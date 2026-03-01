const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export async function fetchAllPlayers() {
  const response = await fetch(`${API_BASE}/player`)
  if (!response.ok) {
    throw new Error('Failed to fetch players')
  }
  return response.json()
}

export async function addPlayer(playerData) {
  const response = await fetch(`${API_BASE}/players`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(playerData),
  })
  if (!response.ok) {
    throw new Error('Failed to add player')
  }
  return response.json()
}

export async function fetchLichessRating(username) {
  const response = await fetch(`${API_BASE}/rating/lichess/${username}`)
  if (!response.ok) {
    throw new Error('Failed to fetch Lichess rating')
  }
  return response.json()
}
