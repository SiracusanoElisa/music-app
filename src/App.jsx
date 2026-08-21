import { useState } from 'react'
import SearchBar from './components/searchBar/searchBar'
import TrackList from './components/trackList/trackList'
import BackgroundGlow from './components/backgroundGlow/backgroundGlow'
import ErrorMessage from './components/errorMessage/errorMessage'
import Player from './components/player/player'
import Loading from './components/loading/loading'
import { searchTracks } from './services/musicApi'
import './App.css'

function App() {
  const [tracks, setTracks] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(null)
  const [resetKey, setResetKey] = useState(0)

  async function handleSearch(query) {
    setLoading(true)
    setError(null)

    try {
      const results = await searchTracks(query)
      setTracks(results)
    } catch (err) {
      setError(err.message)
      setTracks([])
    } finally {
      setLoading(false)
    }
  }

  function handlePlay(track) {
    setCurrentTrack(track)
  }

  function handleClear() {
    setTracks([])
    setError(null)
    setLoading(false)
    setCurrentTrack(null)
    setResetKey((prev) => prev + 1)
  }

  return (
    <div className="app">
      <BackgroundGlow />
      <SearchBar key={resetKey} onSearch={handleSearch} />

      {(tracks.length > 0 || error) && (
        <button className="clear-button" onClick={handleClear}>
          Clear
        </button>
      )}

      <Loading show={loading} />
      <ErrorMessage message={error} />
      <TrackList tracks={tracks} onPlay={handlePlay} currentTrackId={currentTrack?.id} />
      <Player track={currentTrack} tracks={tracks} onNext={setCurrentTrack} />
    </div>
  )
}

export default App