import React from 'react'
import { useRef } from 'react'
import './Hero1.css'

function Hero1({ onNavigate })
 {
    const heroRef = useRef(null);

  return (
    <section className="herosec" id="hero">
      <div className="hero-contenu">
        <h1>ARE WE ALONE?</h1>
        <p>The truth might be hidden in the desert.</p>
        <button className="btn" onClick={() => onNavigate('question')}>
          Enter the investigation
        </button>
      </div>
    </section>

  )
}

export default Hero1