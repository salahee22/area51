import React from 'react'
import { useState } from "react"
import "./newsletter.css"

function Newsletter() {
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
    <section className="newsletter">

      <h2>Stay informed</h2>

      <ul className="benefits">
        <li>✓ Weekly UFO reports</li>
        <li>✓ Secret documents updates</li>
        <li>✓ Area 51 analysis</li>
        <li>✓ Signal alerts</li>
      </ul>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Subscribe</button>
      </form>

      {message && <p className="message">{message}</p>}

    </section>
  )
}

export default Newsletter