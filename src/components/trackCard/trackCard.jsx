import styles from './trackCard.module.css'

function TrackCard({ title, artist, cover, onPlay, isActive }) {
  return (
    <div className={`${styles.trackCard} ${isActive ? styles.active : ''}`}>
      <img className={styles.cover} src={cover} alt={title} />
      <div className={styles.info}>
        <p className={styles.title}>{title}</p>
        <p className={styles.artist}>{artist}</p>
      </div>
      <button className={styles.playButton} onClick={onPlay}>
        {isActive ? '♪' : '▶'}
      </button>
    </div>
  )
}

export default TrackCard