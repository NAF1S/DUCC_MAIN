import { useState, useEffect, useMemo } from 'react'
import { fetchAllPlayers } from '../api'

function RatingsPage() {
  const [players, setPlayers] = useState([])
  const [status, setStatus] = useState('Loading player ratings...')
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('chesscom') // 'chesscom' or 'lichess'

  useEffect(() => {
    loadRatings()
  }, [])

  const loadRatings = async () => {
    setLoading(true)
    setStatus('Loading player ratings...')

    try {
      const data = await fetchAllPlayers()
      if (!Array.isArray(data) || data.length === 0) {
        setStatus('No players found.')
        setPlayers([])
      } else {
        setPlayers(data)
        setStatus(`Showing ${data.length} player(s).`)
      }
    } catch (error) {
      setStatus('Could not load ratings. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Sort players by selected platform rating (descending, nulls at bottom)
  const sortedPlayers = useMemo(() => {
    const ratingKey = sortBy === 'chesscom' ? 'chesscom_rating' : 'lichess_rating'
    return [...players].sort((a, b) => {
      const ratingA = a[ratingKey]
      const ratingB = b[ratingKey]
      
      // Nulls go to bottom
      if (ratingA === null && ratingB === null) return 0
      if (ratingA === null) return 1
      if (ratingB === null) return -1
      
      // Descending order (highest first)
      return ratingB - ratingA
    })
  }, [players, sortBy])

  const getRatingDisplay = (value) => {
    if (value === null || value === undefined) {
      return 'N/A'
    }
    return String(value)
  }

  return (
    <main className="ratings-page">
      <div className="container">
        <div className="ratings-header">
          <h1>Player Ratings</h1>
          <p>Track player ratings from Chess.com and Lichess.</p>
        </div>

        <div className="ratings-controls">
          <button 
            className="btn btn-primary" 
            onClick={loadRatings}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
          <div className="sort-control">
            <label htmlFor="sortBy">Sort by:</label>
            <select 
              id="sortBy" 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="chesscom">Chess.com Rating</option>
              <option value="lichess">Lichess Rating</option>
            </select>
          </div>
          <span className="ratings-status">{status}</span>
        </div>

        {sortedPlayers.length > 0 && (
          <>
            {/* Desktop Table */}
            <div className="ratings-table-container">
              <table className="ratings-table" aria-label="Player ratings">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Chess.com Username</th>
                    <th className={sortBy === 'chesscom' ? 'sorted-column' : ''}>Chess.com Rating</th>
                    <th>Lichess Username</th>
                    <th className={sortBy === 'lichess' ? 'sorted-column' : ''}>Lichess Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedPlayers.map((player, index) => (
                    <tr key={player.id}>
                      <td>{index + 1}</td>
                      <td>{player.name ?? 'Unknown'}</td>
                      <td>{player.chesscom_username || '-'}</td>
                      <td className={`rating-cell ${sortBy === 'chesscom' ? 'sorted-column' : ''}`}>{getRatingDisplay(player.chesscom_rating)}</td>
                      <td>{player.lichess_username || '-'}</td>
                      <td className={`rating-cell ${sortBy === 'lichess' ? 'sorted-column' : ''}`}>{getRatingDisplay(player.lichess_rating)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="ratings-cards">
              {sortedPlayers.map((player, index) => (
                <div className="rating-card" key={player.id}>
                  <div className="rating-card-header">
                    <span className="rating-card-rank">#{index + 1}</span>
                    <span className="rating-card-name">{player.name ?? 'Unknown'}</span>
                  </div>
                  <div className="rating-card-body">
                    <div className={`rating-card-platform ${sortBy === 'chesscom' ? 'highlighted' : ''}`}>
                      <span className="platform-label">Chess.com</span>
                      <span className="platform-username">{player.chesscom_username || '-'}</span>
                      <span className="platform-rating">{getRatingDisplay(player.chesscom_rating)}</span>
                    </div>
                    <div className={`rating-card-platform ${sortBy === 'lichess' ? 'highlighted' : ''}`}>
                      <span className="platform-label">Lichess</span>
                      <span className="platform-username">{player.lichess_username || '-'}</span>
                      <span className="platform-rating">{getRatingDisplay(player.lichess_rating)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default RatingsPage
