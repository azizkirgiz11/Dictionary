import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BookOpen,
  House as HomeIcon,
  Star,
  Clock,
  User,
  Phone,
  Info,
} from "phosphor-react";
import styles from "../styles/Header.module.css";

const Header = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoLink}>
        <div className={styles.logoSection}>
          <BookOpen size={45} color="#5b3df5" />
          <div>
            <h2 className={styles.logoTitle}>Русский Словарь</h2>
            <p className={styles.logoSubtitle}>Слова, которые открывают мир</p>
          </div>
        </div>
      </Link>

      <nav className={styles.nav}>
        <Link
          to="/"
          className={`${styles.navItem} ${isActive('/') ? styles.active : ''}`}
        >
          <HomeIcon size={25} /> Главная
        </Link>

        <Link
          to="/Favorite"
          className={`${styles.navItem} ${isActive('/Favorite') ? styles.active : ''}`}
        >
          <Star size={25} /> Избранные слова
        </Link>

        <Link
          to="/Recent"
          className={`${styles.navItem} ${isActive('/Recent') ? styles.active : ''}`}
        >
          <Clock size={25} /> Последние поиски
        </Link>

        <Link
          to="/About"
          className={`${styles.navItem} ${isActive('/About') ? styles.active : ''}`}
        >
          <Info size={25} /> О нас
        </Link>

        <Link
          to="/Contact"
          className={`${styles.navItem} ${isActive('/Contact') ? styles.active : ''}`}
        >
          <Phone size={25} /> Контакты
        </Link>
      </nav>
      <Link
        to="/Login"
        className={`${styles.navItem} ${isActive('/Login') ? styles.active : ''}`}
      >
        <button className={styles.loginBtn}>
          <User size={25} /> Войти
        </button>
      </Link>
    </header>
  );
};

export default Header;
