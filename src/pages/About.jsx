import React from 'react'
import { BookOpen, Target, Heart, Zap, Globe, Users } from 'lucide-react'
import styles from '../styles/About.module.css'
import { FaBook } from "react-icons/fa";
import { MdMenuBook } from "react-icons/md";

const About = () => {
  const features = [
    {
      icon: <BookOpen size={40} color="#5b3df5" />,
      title: "Обширный словарь",
      description: "Более 100 000 слов и выражений русского языка с подробными определениями и примерами использования."
    },
    {
      icon: <Zap size={40} color="#5b3df5" />,
      title: "Быстрый поиск",
      description: "Мгновенный поиск по словам с автодополнением и умными подсказками для точных результатов."
    },
    {
      icon: <Heart size={40} color="#5b3df5" />,
      title: "Избранные слова",
      description: "Сохраняйте любимые слова и выражения для быстрого доступа и повторения."
    },
  ]

  const stats = [
    { number: "100K+", label: "Слов в словаре" },
    { number: "50K+", label: "Активных пользователей" },
    { number: "4.9", label: "Рейтинг приложения" },
    { number: "24/7", label: "Доступность" }
  ]

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>О проекте Русский Словарь</h1>
          <p className={styles.heroSubtitle}>
            Ваш надежный помощник в изучении русского языка. Современное приложение
            для поиска значений слов, изучения синонимов и улучшения словарного запаса.
          </p>
          <div className={styles.heroStats}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.stat}>
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.heroImage}>
          <FaBook size={220} color="#5b3df5" />
          <MdMenuBook size={220} color="#5b3df5" />
        </div>
      </div>

      <div className={styles.mission}>
        <div className={styles.missionContent}>
          <Target size={48} className={styles.missionIcon} />
          <h2 className={styles.missionTitle}>Наша миссия</h2>
          <p className={styles.missionText}>
            Мы стремимся сделать изучение русского языка доступным и увлекательным для всех.
            Наш словарь сочетает в себе традиции академической лингвистики с современными
            технологиями, чтобы помочь вам расширить словарный запас и улучшить понимание языка.
          </p>
        </div>
      </div>

      <div className={styles.features}>
        <h2 className={styles.sectionTitle}>Возможности</h2>
        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featureCard}>
              <div className={styles.featureIcon}>
                {feature.icon}
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.vision}>
        <div className={styles.visionContent}>
          <Users size={48} className={styles.visionIcon} />
          <h2 className={styles.visionTitle}>Наше видение</h2>
          <p className={styles.visionText}>
            Стать ведущей платформой для изучения русского языка в цифровую эпоху.
            Мы верим, что качественное образование должно быть доступно каждому,
            независимо от места проживания и уровня подготовки.
          </p>
          <div className={styles.visionPoints}>
            <div className={styles.point}>
              <span className={styles.pointIcon}>🎯</span>
              <span>Инновационные методы обучения</span>
            </div>
            <div className={styles.point}>
              <span className={styles.pointIcon}>🌍</span>
              <span>Доступность для всех</span>
            </div>
            <div className={styles.point}>
              <span className={styles.pointIcon}>📚</span>
              <span>Качественный контент</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About