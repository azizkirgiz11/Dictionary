import React from 'react'
import { Users, Code, Palette, Globe } from 'lucide-react'
import styles from '../styles/Group.module.css'

const Group = () => {
  const teamMembers = [
    {
      name: "Мамбетов Азиз",
      role: "Ведущий разработчик",
      description: "Специалист по React и Node.js. Создает надежные и масштабируемые веб-приложения.",
      icon: <Code size={40} color="#5b3df5" />,
      skills: ["React", "Node.js", "MongoDB", "TypeScript"]
    },
    {
      name: "Тилеков Али Ахмед",
      role: "UI/UX Дизайнер",
      description: "Создает красивые и интуитивные пользовательские интерфейсы. Фокус на пользовательском опыте.",
      icon: <Palette size={40} color="#5b3df5" />,
      skills: ["Figma", "Adobe XD", "CSS", "Prototyping"]
    },
    {
      name: "Жумгалбеова Арууке",
      role: "Фронтенд разработчик",
      description: "Специализируется на создании современных веб-интерфейсов с использованием последних технологий.",
      icon: <Globe size={40} color="#5b3df5" />,
      skills: ["HTML", "CSS", "JavaScript", "Vue.js"]
    }
  ]

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Users size={48} className={styles.headerIcon} />
        <h1 className={styles.title}>Наша команда</h1>
        <p className={styles.subtitle}>
          Встречайте талантливую команду разработчиков, стоящих за проектом Русский Словарь
        </p>
      </div>

      <div className={styles.teamGrid}>
        {teamMembers.map((member, index) => (
          <div key={index} className={styles.memberCard}>
            <div className={styles.memberIcon}>
              {member.icon}
            </div>
            <div className={styles.memberInfo}>
              <h3 className={styles.memberName}>{member.name}</h3>
              <p className={styles.memberRole}>{member.role}</p>
              <p className={styles.memberDescription}>{member.description}</p>
              <div className={styles.skills}>
                {member.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className={styles.skillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.aboutSection}>
        <h2 className={styles.aboutTitle}>О проекте</h2>
        <p className={styles.aboutText}>
          Русский Словарь — это современное веб-приложение для изучения русского языка.
          Наша команда стремится сделать процесс изучения слов максимально простым и увлекательным.
          Мы используем передовые технологии и современный дизайн для создания лучшего опыта обучения.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>3</span>
            <span className={styles.statLabel}>Члена команды</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>2026</span>
            <span className={styles.statLabel}>Год создания</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>∞</span>
            <span className={styles.statLabel}>Слов в словаре</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Group
