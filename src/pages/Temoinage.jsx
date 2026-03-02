import React from 'react'
import { useState, useRef } from 'react'
import './Temoinage.css'
import img1 from '../assets/temoignage1.jpg'
import img2 from '../assets/temoignage2.jpg'
import img3 from '../assets/temoignage3.jpg'








function Temoignages() {
  const temoignagesInitiaux = [
  {
    id: 1,
    nom: 'Marcus R.',
    lieu: 'Phoenix, Arizona',
    date: '12 Mars 1997',
    texte: "C'était silencieux. Une forme triangulaire, peut-être un kilomètre de large, glissait au-dessus de nous. Aucun bruit. Ma femme a attrapé mon bras et on a juste... regardé.",
    tag: 'Phoenix Lights',
    verifie: true,
  },
  {
    id: 2,
    nom: 'Lena K.',
    lieu: 'Rendlesham Forest, UK',
    date: '27 Décembre 1980',
    texte: "J'étais en patrouille quand j'ai vu des lumières dans les arbres. L'engin était métallique, il flottait juste au-dessus du sol. Il a laissé des marques triangulaires.",
    tag: 'Témoignage Militaire',
    verifie: true,
  },
  {
    id: 3,
    nom: 'Carlos M.',
    lieu: 'Roswell, New Mexico',
    date: '8 Juillet 1947',
    texte: "On a trouvé les débris avant l'armée. Le métal était léger comme du papier mais impossible à plier. Il y avait des inscriptions dessus.",
    tag: 'Roswell',
    verifie: false,
  },
];
 

const [temoignages, setTemoignages] = useState(temoignagesInitiaux)
  const [showForm, setShowForm] = useState(false)
  const [nom, setNom] = useState('')
  const [lieu, setLieu] = useState('')
  const [texte, setTexte] = useState('')
  
  const [success, setSuccess] = useState(false)
  const fileRef = useRef()

  

  const handleSubmit = () => {
    if (!nom || !texte) return
    const nouveau = {
      id: Date.now(),
      nom,
      lieu: lieu || 'Lieu inconnu',
      date: new Date().toLocaleDateString('fr-FR'),
      texte,
      tag: 'Nouveau rapport',
      verifie: false,
      
    }
    setTemoignages([nouveau, ...temoignages])
    setNom('')
    setLieu('')
    setTexte('')
    setPhotoPreview(null)
    setShowForm(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }
  

  return (
    <div className="temoignages-page">

      
      <header className="temo-header">
        <a href="/" className="temo-back">← AREA 51</a>
        <h1 className="temo-title">TÉMOIGNAGES 👽</h1>
        <p className="temo-subtitle">Rapports de témoins — Accès restreint</p>
      </header>

      
      <section className="temo-section">
        <h2 className="temo-section-title">Photos & Preuves</h2>
        <div className="photos-grid">

          <div className="photo-card">
            <div className="photo-tag">CLASSIFIÉ</div>
            <img
             src={img3} alt="Objet non identifié" 
             />
            <p className="photo-caption">Objet non identifié — Roswell, 1947</p>
          </div>

          <div className="photo-card">
            <div className="photo-tag">DÉCLASSIFIÉ</div>
            <img
             src={img1} alt="Lumières de Phoenix" 
             />
            <p className="photo-caption">Lumières de Phoenix — Arizona, 1997</p>
          </div>

          <div className="photo-card">
            <div className="photo-tag">TOP SECRET</div>
            <img
             src={img2} alt="Signal inconnu" 
             />
            <p className="photo-caption">Signal inconnu — Nevada, 2004</p>
          </div>

          
         

        </div>
      </section>

      
      <section className="temo-section">
        <h2 className="temo-section-title">Témoignages des témoins</h2>
        <div className="cards-list">
          {temoignages.map((t) => (
            <div key={t.id} className="temo-card">
              <div className="temo-card-header">
                <div className="temo-avatar">
                  {t.photo
                    ? <img src={t.photo}  alt={t.nom} className="avatar-img" />
                    : <span>👤</span>
                  }
                </div>
                <div className="temo-card-info">
                  <div className="temo-card-nom">{t.nom}</div>
                  <div className="temo-card-meta">📍 {t.lieu} &nbsp;|&nbsp; 🕐 {t.date}</div>
                  <div className={`temo-badge ${t.verifie ? 'verifie' : 'non-verifie'}`}>
                    {t.verifie ? '✓ Vérifié' : '⚠ Non vérifié'}
                  </div>
                </div>
                <div className="temo-tag">{t.tag}</div>
              </div>
              <p className="temo-card-texte">"{t.texte}"</p>
            </div>
          ))}
        </div>
      </section>

      
      <section className="temo-section">
        {success && <p className="success-msg">✓ Votre témoignage a été soumis !</p>}

        <button className="btn-soumettre" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Annuler' : '+ Soumettre votre témoignage'}
        </button>

        {showForm && (
          <div className="form-box">
            <h3 className="form-title">// Nouveau témoignage</h3>

            <div className="form-group">
              <label>Votre nom *</label>
              <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Votre nom..." />
            </div>

            <div className="form-group">
              <label>Lieu de l'incident</label>
              <input value={lieu} onChange={(e) => setLieu(e.target.value)} placeholder="Ville, Pays..." />
            </div>

            <div className="form-group">
              <label>Votre témoignage *</label>
              <textarea value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Décrivez ce que vous avez vu..." rows={5} />
            </div>

            <button className="submit-btn" onClick={handleSubmit}>Soumettre</button>
            
          </div>
        )}
      </section>

      <footer className="temo-footer">
        <p>AREA 51 </p>
      </footer>

    </div>
  )
}

export default Temoignages