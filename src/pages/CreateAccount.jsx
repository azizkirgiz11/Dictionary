import React, { useState, useEffect } from 'react'
import { AtSign, Lock, Eye, EyeOff } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import styles from '../styles/Login.module.css'

const API_URL = 'https://2a5789d8429a851e.mokky.dev/users'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.state?.signupSuccess) {
      setMessage('Аккаунт создан. Теперь войдите.')
    }
  }, [location.state])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const query = new URLSearchParams({
        email: email.trim().toLowerCase(),
        password,
      })
      const response = await fetch(`${API_URL}?${query.toString()}`)
      if (!response.ok) {
        throw new Error('Сервер недоступен')
      }
      const users = await response.json()

      if (!Array.isArray(users) || users.length === 0) {
        setMessage('Неверный email или пароль.')
        return
      }

      const user = users[0]
      const storage = remember ? localStorage : sessionStorage
      storage.setItem('loggedUser', JSON.stringify({ email: user.email }))
      setMessage('Вход выполнен. Перенаправление на главную...')
      setTimeout(() => {
        navigate('/')
      }, 1000)
    } catch (error) {
      setMessage('Не удалось выполнить вход. Попробуйте позже.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <div className={styles.intro}>
          <span className={styles.badge}>Добро пожаловать</span>
          <h1 className={styles.heading}>Вход в личный кабинет</h1>
          <p className={styles.description}>
            Введите данные для доступа к своему словарю и последним поискам.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span className={styles.label}>Электронная почта</span>
            <div className={styles.inputGroup}>
              <AtSign className={styles.icon} />
              <input
                type="email"
                placeholder="ivan@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                required
              />
            </div>
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Пароль</span>
            <div className={styles.inputGroup}>
              <Lock className={styles.icon} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Введите пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                required
              />
              <button
                type="button"
                className={styles.toggle}
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <div className={styles.actionsRow}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Запомнить меня</span>
            </label>
            <a href="#" className={styles.forgot}>
              Забыли пароль?
            </a>
          </div>

          <button className={styles.submitBtn} type="submit" disabled={loading}>
            {loading ? 'Проверка...' : 'Войти'}
          </button>

          {message && <p className={styles.message}>{message}</p>}

          <div className={styles.linkRow}>
            <span>Нет аккаунта?</span>
            <Link to="/CreateAccount" className={styles.linkButton}>
              Создать аккаунт
            </Link>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Login