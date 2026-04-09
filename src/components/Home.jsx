import React, { useState } from "react";
import {
  Star,
  Clock,
  Info,
  Search,
  Loader2,
  ChevronRight,
  Heart,
} from "lucide-react";
import styles from "../styles/Home.module.css";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "dict.1.1.20260409T073729Z.6b5f996e8b1d7560.93f8ad20e6515ef819082caa5fe5b6a98ab3b12c".trim();

  const cards = [
    { icon: <Star size={40} color="#fbbf24" />, title: "Избранные слова" , text: "Вы можете добавить список ваших любимых слов и их значений, слов, которые вы считаете значимыми или которые пытаетесь выучить." },
    { icon: <Clock size={40} color="#5b3df5" />, title: "Последние поиски", text: "Вы можете просмотреть историю своих недавних поисковых запросов внутри приложения или на внешней платформе." },
    { icon: <Info size={40} color="#5b3df5" />, title: "О нас", text: "Вы можете написать короткий текст, включающий такую информацию, как назначение приложения, команда разработчиков или контактные данные" },
  ];

  const quotes = [
    {
      text: "Словарь — это вселенная в алфавитном порядке.",
      author: "Анатоль Франс",
    },
    { text: "Словари — это зеркала разума.", author: "Сэмюэл Джонсон" },
    {
      text: "Словарь — это вся история народа, заключенная в одной книге.",
      author: "Виктор Гюго",
    },
  ];

  const saveToRecent = (word) => {
    const recent = localStorage.getItem('recentSearches');
    let searches = recent ? JSON.parse(recent) : [];
    
    searches = searches.filter(item => item.word.toLowerCase() !== word.toLowerCase());
    
    searches.unshift({
      word: word,
      timestamp: new Date().toISOString()
    });
    
    searches = searches.slice(0, 20);
    
    localStorage.setItem('recentSearches', JSON.stringify(searches));
  };

  const addToFavorites = (wordData) => {
    const favorites = localStorage.getItem('favoriteWords');
    let favoriteWords = favorites ? JSON.parse(favorites) : [];
    
    // Zaten favorilerde varsa ekleme
    const alreadyExists = favoriteWords.some(item => item.word === wordData.word);
    if (alreadyExists) return;
    
    // Yeni favoriyi ekle
    favoriteWords.push({
      ...wordData,
      dateAdded: new Date().toISOString()
    });
    
    localStorage.setItem('favoriteWords', JSON.stringify(favoriteWords));
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://dictionary.yandex.net/api/v1/dicservice.json/lookup?key=${API_KEY}&lang=ru-ru&text=${searchTerm}`
      );
      const data = await response.json();
      if (data.def && data.def.length > 0) {
        setResults(data.def);
        saveToRecent(searchTerm);
      } else {
        setResults([]);
        setError("К сожалению, слово не найдено.");
      }
    } catch (err) {
      setError("Ошибка при получении данных.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <main className={styles.mainContent}>
        <h1 className={styles.heroTitle}>Русский Словарь</h1>
        <p className={styles.heroSubtitle}>
          Найдите значение и примеры использования любого слова
        </p>

        <div className={styles.searchContainer}>
          <div className={styles.searchIconWrapper}>
            <Search color="gray" size={20} />
          </div>
          <input
            type="text"
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Введите слово на русском..."
          />
          <button
            className={styles.searchBtn}
            onClick={handleSearch}
            disabled={loading}
          >
            {loading ? (
              <Loader2 className={styles.spinner} size={18} />
            ) : (
              "Найти"
            )}
          </button>
        </div>

        {(results || error) && (
          <div className={styles.resultsArea}>
            {error && <p className={styles.errorMsg}>{error}</p>}

            {results &&
              results.map((def, i) => (
                <div key={i} className={styles.resultCard}>
                  <div className={styles.wordHeader}>
                    <div className={styles.wordInfo}>
                      <h2 className={styles.wordTitle}>{def.text}</h2>
                      {def.ts && (
                        <span className={styles.transcription}>[{def.ts}]</span>
                      )}
                      <span className={styles.posTag}>{def.pos}</span>
                    </div>
                    <button
                      className={styles.favoriteBtn}
                      onClick={() => addToFavorites({
                        word: def.text,
                        translation: def.tr[0]?.text,
                        pos: def.pos,
                        meanings: def.tr.flatMap(tr => tr.mean ? tr.mean.map(m => m.text) : [])
                      })}
                      title="Добавить в избранное"
                    >
                      <Heart size={20} />
                    </button>
                  </div>

                  {def.tr.map((tr, j) => (
                    <div key={j} className={styles.meaningBlock}>
                      <div className={styles.mainTr}>
                        <ChevronRight size={14} color="#5b3df5" />
                        <strong>{tr.text}</strong>
                        {tr.gen && (
                          <span className={styles.gender}>({tr.gen}.)</span>
                        )}
                      </div>

                      {tr.mean && (
                        <p className={styles.detailText}>
                          <span className={styles.label}>Значение:</span>{" "}
                          {tr.mean.map((m) => m.text).join(", ")}
                        </p>
                      )}

                      {tr.syn && (
                        <p className={styles.detailText}>
                          <span className={styles.label}>Синонимы:</span>{" "}
                          {tr.syn.map((s) => s.text).join(", ")}
                        </p>
                      )}

                      {tr.ex && (
                        <div className={styles.exampleBox}>
                          {tr.ex.map((ex, k) => (
                            <div key={k} className={styles.exLine}>
                              • {ex.text} — <small>{ex.tr[0].text}</small>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}

            <footer className={styles.yandexFooter}>
              <a
                href="https://tech.yandex.ru/dictionary/"
                target="_blank"
                rel="noreferrer"
              >
                Реализовано при помощи сервиса «Яндекс.Словарь»
              </a>
            </footer>
          </div>
        )}

        <div className={styles.cardsGrid}>
          {cards.map((item, i) => (
            <div key={i} className={styles.card}>
              {item.icon}
              <h3>{item.title}</h3>
              <p style={{ color: "gray" }}>{item.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.quotesSection}>
          {quotes.map((quote, idx) => (
            <div key={idx} className={styles.quoteCard}>
              <p className={styles.quoteText}>"{quote.text}"</p>
              <p className={styles.quoteAuthor}>— {quote.author}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;