import styles from './errorMessage.module.css'

function ErrorMessage({ message }) {
  if (!message) return null

  return <p className={styles.errorMessage}>{message}</p>
}

export default ErrorMessage