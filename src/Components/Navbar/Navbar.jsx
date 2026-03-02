import React, { useState } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'

function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavigate = (page) => {
    onNavigate(page)
    setMenuOpen(false)
  }

  return (
    <div>
      <nav className="navbar">
        <div className="nav-cont">
          <h1 className="logo">AREA 51</h1>

          <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
            <li>
              <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <button onClick={() => handleNavigate('question')}>Investigation</button>
            </li>
            <li>
              <button onClick={() => handleNavigate('evidence')}>Evidence</button>
            </li>
            <li>
              <button onClick={() => handleNavigate('final')}>The Truth</button>
            </li>
            <li>
              <Link to="/temoignages" className="nav-link" onClick={() => setMenuOpen(false)}>
                Témoignages
              </Link>
            </li>
          </ul>

          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar