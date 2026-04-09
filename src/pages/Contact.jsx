import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from 'lucide-react'
import styles from '../styles/Contact.module.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('Отправка сообщения...')

    try {
      const response = await fetch('https://2a5789d8429a851e.mokky.dev/oppiniones', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          timestamp: new Date().toISOString(),
        }),
      })

      if (!response.ok) {
        throw new Error('Ошибка при отправке')
      }

      setMessage('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setMessage('Произошла ошибка при отправке. Попробуйте позже.')
    }
  }

  const contactInfo = [
    {
      icon: <Mail size={24} color="#5b3df5" />,
      title: "Email",
      content: "info@gmail.com",
      description: "Для общих вопросов и поддержки"
    },
    {
      icon: <Phone size={24} color="#5b3df5" />,
      title: "Телефон",
      content: "+996 (701) 123 456",
      description: "Пн-Пт: 9:00 - 06:00 (Киргизия)"
    },
    {
      icon: <MapPin size={24} color="#5b3df5" />,
      title: "Адрес",
      content: "Киргизия, Каракол",
      description: "ул. Токтогула, д. 15"
    },
    {
      icon: <Clock size={24} color="#5b3df5" />,
      title: "Рабочее время",
      content: "Пн - Пт: 9:00 - 06:00",
      description: "Сб - Вс: выходной"
    }
  ]

  const faqItems = [
    {
      question: "Как добавить новое слово в словарь?",
      answer: "Вы можете предложить новое слово через форму обратной связи или написать нам на email."
    },
    {
      question: "Есть ли мобильное приложение?",
      answer: "В настоящее время мы разрабатываем мобильное приложение. Следите за обновлениями!"
    },
    {
      question: "Как восстановить пароль?",
      answer: "Используйте функцию 'Забыли пароль?' на странице входа или свяжитесь с поддержкой."
    }
  ]

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Свяжитесь с нами</h1>
        <p className={styles.subtitle}>
          У вас есть вопросы или предложения? Мы всегда готовы помочь и выслушать ваше мнение.
        </p>
      </div>

      <div className={styles.content}>
        <div className={styles.contactInfo}>
          <h2 className={styles.sectionTitle}>Контактная информация</h2>
          <div className={styles.infoGrid}>
            {contactInfo.map((info, index) => (
              <div key={index} className={styles.infoCard}>
                <div className={styles.infoIcon}>
                  {info.icon}
                </div>
                <div className={styles.infoContent}>
                  <h3 className={styles.infoTitle}>{info.title}</h3>
                  <p className={styles.infoMain}>{info.content}</p>
                  <p className={styles.infoDesc}>{info.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.contactForm}>
          <h2 className={styles.sectionTitle}>Напишите нам</h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Имя *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Ваше имя"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="ваш@email.com"
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Тема *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={styles.input}
                placeholder="Тема сообщения"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Сообщение *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Ваше сообщение..."
                rows="6"
                required
              ></textarea>
            </div>

            <button type="submit" className={styles.submitBtn}>
              <Send size={18} />
              Отправить сообщение
            </button>

            {message && <p className={styles.successMessage}>{message}</p>}
          </form>
        </div>
      </div>

      <div className={styles.faq}>
        <h2 className={styles.sectionTitle}>Часто задаваемые вопросы</h2>
        <div className={styles.faqGrid}>
          {faqItems.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <div className={styles.faqQuestion}>
                <MessageCircle size={20} color="#5b3df5" />
                <h3>{faq.question}</h3>
              </div>
              <p className={styles.faqAnswer}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.social}>
        <h2 className={styles.sectionTitle}>Следите за нами</h2>
        <p className={styles.socialText}>
          Присоединяйтесь к нашему сообществу в социальных сетях для получения обновлений и новостей.
        </p>
        <div className={styles.socialLinks}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            Facebook
          </a>
          <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            Telegram
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            Instagram
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            YouTube
          </a>
        </div>
      </div>
    </div>
  )
}

export default Contact