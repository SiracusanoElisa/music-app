import { useState } from 'react'
import styles from './searchBar.module.css'

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (query.trim() === '') return
    onSearch(query)
  }

  return (
    <div className={styles.searchBarWrapper}>
      <h1 className={styles.searchTitle}>Music App</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a track or artist..."
        />
        <button className={styles.button} type="submit">Search</button>
      </form>
    </div>
  )
}

export default SearchBar