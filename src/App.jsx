// src/App.jsx
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        {/* Bagian Icon Gerak-Gerak */}
        <div className="icon-container">
          <div className="floating-icon">🚀</div>
          <div className="floating-icon">⚛️</div>
          <div className="floating-icon">💻</div>
        </div>

        {/* Judul Keren */}
        <h1>Windy Cantik Disini!!!</h1>
        <p>Frontend Developer in The Making</p>

        {/* Kartu Interaktif */}
        <div className="card">
          <p>Wassup best</p>
          <p>Klik tombol di bawah ini untuk melihat seberapa mantap gweh!</p>
          <br />
          <button onClick={() => setCount((count) => count + 1)}>
            sekali aja {count} 🔥
          </button>
        </div>

        {/* Footer sesuai request */}
        <div className="footer">
          Copyright &copy; 2025 Lia Cantik sekali
        </div>
      </div>
    </>
  )
}

export default App