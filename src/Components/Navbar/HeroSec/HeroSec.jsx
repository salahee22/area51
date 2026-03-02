import React from 'react'
import './HeroSec.css'
import { useRef } from 'react';
function HeroSec({ onNavigate }) {
  const questionRef = useRef(null);
  const scrollToSection = () => {
  const section = document.querySelector('.question');
  section?.scrollIntoView({ behavior: 'smooth' });

}

  return (
    <div>
       <section className="section qst" id="question">
        <h2>Do aliens exist?</h2>
        <div className="choix">
          <button onClick={() => onNavigate('evidence')}>YES 👽</button>
          <button onClick={() => onNavigate('evidence')}>NO 🛰️</button>
          <button onClick={() => onNavigate('evidence')}>I WANT THE TRUTH</button>
        </div>
      </section>

      <section className="section evidence" id="evidence">
        <h2>Possible Evidence</h2>
        <div className="cards">
          <div className="card">
            <div className="cardIcon">👁️</div>
            <div className="card-titre">Witness reports</div>
          </div>
          <div className="card">
            <div className="cardIcon">📡</div>
            <div className="card-titre">Unknown signals</div>
          </div>
          <div className="card">
            <div className="cardIcon">🛸</div>
            <div className="card-titre">Classified aircraft</div>
          </div>
        </div>
      </section>
       

    </div>
  )
}

export default HeroSec