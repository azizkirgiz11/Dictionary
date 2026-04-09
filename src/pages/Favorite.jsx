import React, { useState, useEffect } from 'react'
import { Heart, Trash2, Search, Star } from 'lucide-react'
import styles from '../styles/Favorite.module.css'

const Favorite = () => {
  const [favorites, setFavorites] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('favoriteWords')
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }, [])

  const removeFavorite = (wordToRemove) => {
    const updated = favorites.filter(item => item.word !== wordToRemove)
    setFavorites(updated)
    localStorage.setItem('favoriteWords', JSON.stringify(updated))
  }

  const clearAllFavorites = () => {
    setFavorites([])
    localStorage.removeItem('favoriteWords')
  }

  const filteredFavorites = favorites.filter(item =>
    item.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.translation && item.translation.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <Heart size={32} className={styles.icon} />
          <h1 className={styles.title}>Избранные слова</h1>
        </div>
        {favorites.length > 0 && (
          <button className={styles.clearBtn} onClick={clearAllFavorites}>
            <Trash2 size={20} />
            Очистить все
          </button>
        )}
      </div>

      {favorites.length > 0 && (
        <div className={styles.searchContainer}>
          <div className={styles.searchIcon}>
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Поиск среди избранных слов..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      )}

      {favorites.length === 0 ? (
        <div className={styles.empty}>
          <Star size={48} className={styles.emptyIcon} />
          <h2 className={styles.emptyTitle}>Нет избранных слов</h2>
          <p className={styles.emptyText}>
            Добавляйте слова в избранное, чтобы быстро находить их позже.
          </p>
          <p className={styles.emptyHint}>
            Нажмите на сердечко рядом со словом в результатах поиска.
          </p>
        </div>
      ) : (
        <div className={styles.favoritesGrid}>
          {filteredFavorites.map((item, index) => (
            <div key={index} className={styles.favoriteCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.word}>{item.word}</h3>
                <button
                  className={styles.removeBtn}
                  onClick={() => removeFavorite(item.word)}
                  title="Удалить из избранного"
                >
                  <Heart size={18} fill="currentColor" />
                </button>
              </div>

              {item.translation && (
                <p className={styles.translation}>{item.translation}</p>
              )}

              {item.pos && (
                <span className={styles.posTag}>{item.pos}</span>
              )}

              {item.meanings && item.meanings.length > 0 && (
                <div className={styles.meanings}>
                  <h4 className={styles.meaningsTitle}>Значения:</h4>
                  <ul className={styles.meaningsList}>
                    {item.meanings.slice(0, 3).map((meaning, idx) => (
                      <li key={idx} className={styles.meaningItem}>
                        {meaning}
                      </li>
                    ))}
                  </ul>
                  {item.meanings.length > 3 && (
                    <p className={styles.moreMeanings}>
                      + ещё {item.meanings.length - 3} значения
                    </p>
                  )}
                </div>
              )}

              <div className={styles.cardFooter}>
                <span className={styles.date}>
                  Добавлено: {new Date(item.dateAdded).toLocaleDateString('ru-RU')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {favorites.length > 0 && filteredFavorites.length === 0 && (
        <div className={styles.noResults}>
          <Search size={32} className={styles.noResultsIcon} />
          <p className={styles.noResultsText}>
            По запросу "{searchTerm}" ничего не найдено
          </p>
        </div>
      )}
    </div>
  )
}

export default Favorite