import { useRef } from 'react';
import './final.css';
import { useState } from 'react';

export default function Final() {
  const finalRef = useRef(null);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setMessage("Enter a valid email");
      return;
    }

    setMessage("Subscribed successfully!");
    setEmail("");
  }

  return (
    <div>

      <section className="newsletter">

        <div className="newsletter-container">
          <h2 className="newsletter-title">Stay Informed</h2>
          <p className="newsletter-subtitle">Subscribe to our weekly updates on UFO sightings and Area 51 mysteries</p>

          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Get the Latest Discoveries</h3>
              <ul className="benefits-list">
                <li className="benefit-item">
                  <span className="check-mark">✓</span>
                  <span>Weekly UFO sighting reports</span>
                </li>
                <li className="benefit-item">
                  <span className="check-mark">✓</span>
                  <span>Declassified document updates</span>
                </li>
                <li className="benefit-item">
                  <span className="check-mark">✓</span>
                  <span>Exclusive Area 51 analysis</span>
                </li>
                <li className="benefit-item">
                  <span className="check-mark">✓</span>
                  <span>Mysterious signal alerts</span>
                </li>
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="newsletter-form">
              <h3>Join Our Community</h3>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  value={email}
                  
                  className="email-input"

                />

              </div>
              <button type="submit" className="subscribe-btn" >

                <>
                  <span>Subscribe Now</span>
                  <span className="arrow">→</span>
                </>

              </button>

              <p>Welcome to the truth! Check your email for confirmation.</p>
            </form>
          </div>

        </div>

      </section>



      <section className="final" ref={finalRef} id="final">
        <h2>So… do aliens exist?</h2>
        <p>No proof. No denial. Only secrets.</p>
        
      </section>
    </div>
  )
}
