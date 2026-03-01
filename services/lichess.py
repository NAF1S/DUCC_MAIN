import httpx


async def fetch_lichess_rapid_rating(username: str):
	url = f"https://lichess.org/api/user/{username}"
	headers = {"Accept": "application/json"}

	async with httpx.AsyncClient(timeout=10, follow_redirects=True) as client:
		response = await client.get(url, headers=headers)
		if response.status_code == 404:
			return None

		response.raise_for_status()
		data = response.json()

	return data.get("perfs", {}).get("rapid", {}).get("rating")


# print(fetch_lichess_rapid_rating("nafis01231"))
