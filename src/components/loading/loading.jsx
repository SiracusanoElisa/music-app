import styles from './loading.module.css'

function Loading({ show }) {
  if (!show) return null

  return (
    <div className={styles.loading}>
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
    </div>
  )
}

export default Loading