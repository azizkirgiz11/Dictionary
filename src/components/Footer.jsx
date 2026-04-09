import React from "react";
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import {
  FaInstagram,
  FaTelegramPlane,
  FaFacebook,
  FaYoutube,
} from "react-icons/fa";
import styles from "../styles/Footer.module.css";

const Footer = () => {
  return (
    <div>
      <footer className={styles.footer}>
        <div>
          <Link to="/">
            <div className={styles.footerLogoArea}>
              <BookOpen size={30} color="#5b3df5" />
              <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "bold" }}>
                Русский Словарь
              </h2>
            </div>
          </Link>

          <p className={styles.footerDescription}>
            © Языковой Портал «Контекст», 2026
            <br />
            Грамотность — это модно. Мы помогаем вам говорить и писать правильно каждый день. <br />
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
            <li><Link to="/About" className={styles.footerLink}>О портале</Link></li>
            <li><Link to="/Group" className={styles.footerLink}>Команда</Link></li>
            <li>Обратная связь</li>
            <li>Политика</li>
          </ul>
        </div>

        <div>
          <div>
            <h4 className={styles.footerHeading}>Мы в соцсетях</h4>
            <div className={styles.socialIcons}>
              <a href="https://www.facebook.com/">
                <div className={styles.socialCircle}>
                  <FaFacebook size={20} color="#5b3df5" />
                </div>
              </a>
              <a href="https://web.telegram.org/">
                <div className={styles.socialCircle}>
                  <FaTelegramPlane size={20} color="#5b3df5" />
                </div>
              </a>
              <a href="https://www.instagram.com/">
                <div className={styles.socialCircle}>
                  <FaInstagram size={20} color="#5b3df5" />
                </div>
              </a>
              <a href="https://www.youtube.com/">
                <div className={styles.socialCircle}>
                  <FaYoutube size={20} color="#5b3df5" />
                </div>
              </a>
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
};

export default Footer;
