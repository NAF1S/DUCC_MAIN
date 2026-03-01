import httpx
import asyncio

client = httpx.AsyncClient(timeout=10, follow_redirects=True)

async def fetch_chesscom_rating(username: str):

    url = f"https://api.chess.com/pub/player/{username}/stats"
    r = await client.get(url)
    r.raise_for_status()
    data = r.json()
    rapid = data.get("chess_rapid", {}).get("last", {}).get("rating")

    # set_cached("chesscom", username, {"rapid": rapid})
    return rapid


async def main():
    try:
        rating = await fetch_chesscom_rating("NAF150")
        if rating is None:
            print("No rapid rating found for this user (no rapid games yet).")
        else:
            print(rating)
    finally:
        await client.aclose()


if __name__ == "__main__":
    asyncio.run(main())
