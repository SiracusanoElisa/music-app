import TrackCard from '../trackCard/trackCard'
import styles from './trackList.module.css'

function TrackList({ tracks, onPlay, currentTrackId }) {
  if (!tracks || tracks.length === 0) return null

  return (
    <div className={styles.trackList}>
      {tracks.map((track) => (
        <TrackCard
          key={track.id}
          title={track.title}
          artist={track.artist.name}
          cover={track.album.cover_medium}
          onPlay={() => onPlay(track)}
          isActive={track.id === currentTrackId}
        />
      ))}
    </div>
  )
}

export default TrackList