import React, { useState } from "react";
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

function App() {
  const [hover, setHover] = useState(null);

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
  const hoverStyle = (id, active = false) => ({
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "10px 15px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "0.3s",
    background: active || hover === id ? "#eef0ff" : "transparent",
    color: active || hover === id ? "#5b3df5" : "#333",
  });

  const gradientButtonStyle = (id) => ({
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background:
      hover === id
        ? "linear-gradient(135deg,#5b3df5,#4b2be0)"
        : "linear-gradient(135deg,#6c4cff,#5b3df5)",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "0.3s",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#e6ebff,#f6e9ff)",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <header
        style={{
          background: "white",
          borderRadius: "25px",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
          marginBottom: "40px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <BookOpen size={38} color="#5b3df5" />
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>Русский Словарь</h2>
            <p style={{ margin: 0, fontSize: "13px", color: "gray" }}>
              Слова, которые открывают мир
            </p>
          </div>
        </div>
        <nav style={{ display: "flex", gap: "10px" }}>
          {navItems.map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setHover(item.id)}
              onMouseLeave={() => setHover(null)}
              style={hoverStyle(item.id, item.id === "home")}
            >
              {item.icon} {item.text}
            </div>
          ))}
        </nav>

        <button
          onMouseEnter={() => setHover("login")}
          onMouseLeave={() => setHover(null)}
          style={gradientButtonStyle("login")}
        >
          <User size={18} /> Войти
        </button>
      </header>
      <main style={{ textAlign: "center", marginTop: "60px" }}>
        <h1 style={{ fontSize: "55px", color: "#2f2fa2" }}>
          Добро пожаловать в <br /> Русский Словарь
        </h1>
        <p style={{ color: "gray", marginTop: "10px" }}>
          Найдите значение любого слова на русском языке
        </p>
        <div
          style={{
            margin: "50px auto",
            width: "750px",
            display: "flex",
            alignItems: "center",
            background: "white",
            borderRadius: "50px",
            padding: "5px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.07)",
          }}
        >
          <div style={{ padding: "0 15px" }}>
            <Search color="gray" />
          </div>
          <input
            type="text"
            placeholder="Введите слово на русском..."
            style={{
              flex: 1,
              padding: "18px",
              border: "none",
              outline: "none",
              fontSize: "16px",
              borderRadius: "50px",
            }}
          />
          <button
            onMouseEnter={() => setHover("search")}
            onMouseLeave={() => setHover(null)}
            style={{
              padding: "15px 35px",
              borderRadius: "50px",
              border: "none",
              background:
                hover === "search"
                  ? "linear-gradient(135deg,#5b3df5,#4b2be0)"
                  : "linear-gradient(135deg,#6c4cff,#5b3df5)",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            Найти
          </button>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            marginTop: "70px",
          }}
        >
          {cards.map((item, i) => (
            <div
              key={i}
              onMouseEnter={() => setHover("card" + i)}
              onMouseLeave={() => setHover(null)}
              style={{
                width: "260px",
                background: "white",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center",
                transition: "0.3s",
                transform: hover === "card" + i ? "translateY(-5px)" : "none",
                boxShadow:
                  hover === "card" + i
                    ? "0 20px 40px rgba(0,0,0,0.1)"
                    : "0 10px 30px rgba(0,0,0,0.05)",
              }}
            >
              {item.icon}
              <h3>{item.title}</h3>
              <p style={{ color: "gray" }}>Описание блока как в макете</p>
            </div>
          ))}
        </div>
        <div
          onMouseEnter={() => setHover("quote")}
          onMouseLeave={() => setHover(null)}
          style={{
            marginTop: "80px",
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            width: "650px",
            marginInline: "auto",
            transition: "0.4s",
            transform: hover === "quote" ? "scale(1.03)" : "scale(1)",
            boxShadow:
              hover === "quote"
                ? "0 20px 50px rgba(0,0,0,0.1)"
                : "0 10px 30px rgba(0,0,0,0.05)",
          }}
        >
          <p
            style={{
              fontStyle: "italic",
              color: "#555",
              fontSize: "18px",
              marginBottom: "10px",
            }}
          >
            "Словарь — это вселенная в алфавитном порядке."
          </p>
          <p style={{ color: "#5b3df5", fontWeight: "500" }}>— Анатоль Франс</p>
        </div>
      </main>
    </div>
  );
}

export default App;
