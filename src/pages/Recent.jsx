import React, { useState, useEffect } from 'react'
import { Trash2, Clock, Search } from 'lucide-react'
import styles from '../styles/Recent.module.css'

const Recent = () => {
  const [recentSearches, setRecentSearches] = useState([])

  useEffect(() => {
    // localStorage'dan geçmiş aramaları yükle
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  const clearHistory = () => {
    setRecentSearches([])
    localStorage.removeItem('recentSearches')
  }

  const deleteItem = (index) => {
    const updated = recentSearches.filter((_, i) => i !== index)
    setRecentSearches(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInSeconds = Math.floor((now - date) / 1000)

    if (diffInSeconds < 60) return 'Только что'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} минут назад`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} часов назад`
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} дней назад`
    
    return date.toLocaleDateString('tr-TR')
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <Clock size={32} className={styles.icon} />
          <h1 className={styles.title}>Просмотренные</h1>
        </div>
        {recentSearches.length > 0 && (
          <button className={styles.clearBtn} onClick={clearHistory}>
            <Trash2 size={20} />
            Temizle
          </button>
        )}
      </div>

      {recentSearches.length === 0 ? (
        <div className={styles.empty}>
          <Search size={48} className={styles.emptyIcon} />
          <p className={styles.emptyText}>Поиск еще не проводился.</p>
          <p className={styles.emptySubtext}>Искомые вами слова появятся здесь.</p>
        </div>
      ) : (
        <div className={styles.listContainer}>
          {recentSearches.map((item, index) => (
            <div key={index} className={styles.item}>
              <div className={styles.itemContent}>
                <p className={styles.word}>{item.word}</p>
                <p className={styles.time}>{formatTime(item.timestamp)}</p>
              </div>
              <button
                className={styles.deleteBtn}
                onClick={() => deleteItem(index)}
                title="Sil"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Recent