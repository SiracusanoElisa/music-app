import { useRef, useState, useEffect } from 'react'
import styles from './player.module.css'

function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function Player({ track, tracks, onNext }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLooping, setIsLooping] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)

  useEffect(() => {
    if (track && audioRef.current) {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }, [track])

  if (!track) return null

  function togglePlay() {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  function stop() {
    audioRef.current.pause()
    audioRef.current.currentTime = 0
    setIsPlaying(false)
  }

  function toggleLoop() {
    setIsLooping(!isLooping)
  }

  function handleEnded() {
    if (isLooping) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    } else {
      handleNext()
    }
  }

  function handleNext() {
    const currentIndex = tracks.findIndex((t) => t.id === track.id)
    const nextTrack = tracks[currentIndex + 1]
    if (nextTrack) {
      onNext(nextTrack)
    } else {
      setIsPlaying(false)
    }
  }

  function handlePrevious() {
    const currentIndex = tracks.findIndex((t) => t.id === track.id)
    const previousTrack = tracks[currentIndex - 1]
    if (previousTrack) {
      onNext(previousTrack)
    }
  }

  function handleTimeUpdate() {
    setCurrentTime(audioRef.current.currentTime)
  }

  function handleLoadedMetadata() {
    setDuration(audioRef.current.duration)
  }

  function handleSeek(e) {
    const newTime = Number(e.target.value)
    audioRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  function handleVolumeChange(e) {
    const newVolume = Number(e.target.value)
    audioRef.current.volume = newVolume
    setVolume(newVolume)
  }

  return (
    <div className={styles.player}>
      <audio
        ref={audioRef}
        src={track.preview}
        onEnded={handleEnded}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
      />

      <div className={styles.topRow}>
        <img className={styles.cover} src={track.album.cover_medium} alt={track.title} />
        <div className={styles.info}>
          <p className={styles.title}>{track.title}</p>
          <p className={styles.artist}>{track.artist.name}</p>
        </div>

        <div className={styles.volumeGroup}>
          <span className={styles.volumeIcon}>🔊</span>
          <input
            className={styles.volumeSlider}
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
          />
        </div>

        <div className={styles.controls}>
          <button
            className={`${styles.controlButton} ${isLooping ? styles.active : ''}`}
            onClick={toggleLoop}
            title="Loop"
          >
            🔁
          </button>
          <button className={styles.controlButton} onClick={handlePrevious} title="Previous">
            ⏮
          </button>
          <button className={styles.controlButton} onClick={togglePlay} title="Play/Pause">
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button className={styles.controlButton} onClick={stop} title="Stop">
            ⏹
          </button>
          <button className={styles.controlButton} onClick={handleNext} title="Next">
            ⏭
          </button>
        </div>
      </div>

      <div className={styles.progressRow}>
        <span className={styles.time}>{formatTime(currentTime)}</span>
        <input
          className={styles.progressSlider}
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={currentTime}
          onChange={handleSeek}
        />
        <span className={styles.time}>{formatTime(duration)}</span>
      </div>
    </div>
  )
}

export default Player