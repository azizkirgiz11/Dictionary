import React from "react";
import {
  Home,
  Star,
  Clock,
  Info,
  Phone,
  BookOpen,
  User,
  Search,
} from "lucide-react";
import styles from "./styles/App.module.css";
import { FaInstagram } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

function App() {
  const navItems = [
    { id: "home", icon: <Home size={18} />, text: "Главная" },
    { id: "fav", icon: <Star size={18} />, text: "Избранные слова" },
    { id: "last", icon: <Clock size={18} />, text: "Последние поиски" },
    { id: "about", icon: <Info size={18} />, text: "О нас" },
    { id: "contact", icon: <Phone size={18} />, text: "Контакты" },
  ];

  const cards = [
    { icon: <Star size={40} color="#fbbf24" />, title: "Избранные слова" },
    { icon: <Clock size={40} color="#5b3df5" />, title: "Последние поиски" },
    { icon: <Info size={40} color="#5b3df5" />, title: "О нас" },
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

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logoSection}>
          <BookOpen size={38} color="#5b3df5" />
          <div>
            <h2 className={styles.logoTitle}>Русский Словарь</h2>
            <p className={styles.logoSubtitle}>Слова, которые открывают мир</p>
          </div>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`${styles.navItem} ${item.id === "home" ? styles.navItemActive : ""}`}
            >
              {item.icon} {item.text}
            </div>
          ))}
        </nav>

        <button className={styles.loginBtn}>
          <User size={18} /> Войти
        </button>
      </header>

      <main className={styles.mainContent}>
        <h1 className={styles.heroTitle}>
          Добро пожаловать в <br /> Русский Словарь
        </h1>
        <p className={styles.heroSubtitle}>
          Найдите значение любого слова на русском языке
        </p>

        <div className={styles.searchContainer}>
          <div className={styles.searchIconWrapper}>
            <Search color="gray" />
          </div>
          <input
            type="text"
            placeholder="Введите слово на русском..."
            className={styles.searchInput}
          />
          <button className={styles.searchBtn}>Найти</button>
        </div>

        <div className={styles.cardsSection}>
          {cards.map((item, i) => (
            <div key={i} className={styles.card}>
              {item.icon}
              <h3>{item.title}</h3>
              <p className={styles.cardText}>Описание блока как в макете</p>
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

      <footer className={styles.footer}>
        <div>
          <div className={styles.footerLogoArea}>
            <BookOpen size={30} color="#5b3df5" />
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "bold" }}>
              Русский Словарь
            </h2>
          </div>
          <p className={styles.footerDescription}>
            © Грамота.ru, 2000 – 2026
            <br />
            Свидетельство о регистрации СМИ: <br />
            ЭЛ № ФС 77 - 84700
          </p>
        </div>

        <div>
          <h4 className={styles.footerHeading}>Рубрики</h4>
          <ul className={styles.footerList}>
            <li>Справочная служба</li>
            <li>Словари</li>
            <li>Справочники</li>
            <li>Учебник</li>
          </ul>
        </div>

        <div>
          <h4 className={styles.footerHeading}>О проекте</h4>
          <ul className={styles.footerList}>
            <li>О портале</li>
            <li>Команда</li>
            <li>Обратная связь</li>
            <li>Политика</li>
          </ul>
        </div>

        <div>
          <h4 className={styles.footerHeading}>Мы в соцсетях</h4>
          <div className={styles.socialIcons}>
            <div className={styles.socialCircle}>
              <FaFacebook size={20} color="#5b3df5" />
            </div>
            <div className={styles.socialCircle}>
              <FaTelegramPlane size={20} color="#5b3df5" />
            </div>
            <div className={styles.socialCircle}>
              <FaInstagram size={20} color="#5b3df5" />
            </div>
            <div className={styles.socialCircle}>
              <FaYoutube size={20} color="#5b3df5" />
            </div>
          </div>
          <div className={styles.newsletter}>
            <input placeholder="Ваш email" className={styles.newsletterInput} />
            <button className={styles.newsletterBtn}>OK</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
