import { useState, useEffect } from 'react'
import { fetchAllPlayers } from '../api'

function Rating() {
  const [players, setPlayers] = useState([])
  const [status, setStatus] = useState('Click to load all player ratings.')
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const loadRatings = async () => {
    if (loaded || loading) return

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
        setLoaded(true)
      }
    } catch (error) {
      setStatus('Could not load ratings. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getRatingDisplay = (value) => {
    if (value === null || value === undefined) {
      return 'N/A'
    }
    return String(value)
  }

  return (
    <section className="section" id="rating">
      <div className="container">
        <h2>Rating</h2>
        <p>Track player ratings from Chess.com and Lichess through the DUCC rating feature.</p>
        <div className="rating-board">
          <p className="rating-status">{status}</p>
          <button 
            className="btn btn-primary" 
            onClick={loadRatings}
            disabled={loading || loaded}
            style={{ marginBottom: '1rem' }}
          >
            {loading ? 'Loading...' : loaded ? 'Loaded' : 'Load Ratings'}
          </button>
          {players.length > 0 && (
            <div className="rating-table-wrap">
              <table className="rating-table" aria-label="Player ratings">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Chess.com</th>
                    <th>Lichess</th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((player) => (
                    <tr key={player.id}>
                      <td>{player.name ?? 'Unknown'}</td>
                      <td>{getRatingDisplay(player.chesscom_rating)}</td>
                      <td>{getRatingDisplay(player.lichess_rating)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Rating
