import React from 'react'
import { useState } from 'react'
import './Document.css'

function Document() {
    const [expandedDoc, setExpandedDoc] = useState(null);

 const documents = [
  {
    id: 1,
    title: 'FOUO: Extraterrestrial Contact Protocol',
    date: 'March 15, 1954',
    classification: 'TOP SECRET',
    content: 'Rules for first contact with alien life. Focus on peaceful talk and sharing of scientific knowledge.',
    preview: 'FOUO - Classified'
  },
  {
    id: 2,
    title: 'EYES ONLY: Roswell Materials Analysis',
    date: 'July 22, 1947',
    classification: 'CLASSIFIED',
    content: 'Study of materials found at Roswell. The metal was unknown, incredibly light, and impossible to bend or break.',
    preview: 'EYES ONLY - Classified'
  },
  {
    id: 3,
    title: 'CLASSIFIED: Area 51 Operations Summary',
    date: 'December 31, 1961',
    classification: 'DECLASSIFIED 2023',
    content: 'Area 51 was used to test secret aircraft and study UFOs. Some details are now public but most are still hidden.',
    preview: 'Now Partially Declassified'
  },
  {
    id: 4,
    title: 'SECRET: Bluebook Project Final Report',
    date: 'December 17, 1969',
    classification: 'PARTIALLY DECLASSIFIED',
    content: 'After 22 years of studying UFO reports, 701 cases could not be explained. The government said no aliens, but had no real answer.',
    preview: 'Project Bluebook Records'
  },
  {
    id: 5,
    title: 'RESTRICTED: Communication Signals Database',
    date: 'Ongoing',
    classification: 'TOP SECRET / CODEWORD',
    content: 'Strange signals picked up by military bases around the world. They look intentional. Nobody knows where they come from.',
    preview: 'RESTRICTED ACCESS - Classified'
  },
  {
    id: 6,
    title: 'CLASSIFIED: Advanced Propulsion Systems',
    date: 'Undated',
    classification: 'TS/SCI',
    content: 'Research on alien engine technology found in recovered UFOs. Way more advanced than anything humans have ever built.',
    preview: 'Advanced Technology Research'
  }
]
  return (
    <div>
        <section id="documents" className="documents-section">
      <h2 className="documents-title">Classified Documents</h2>
      <p className="documents-subtitle">Declassified materials and restricted archives</p>

      <div className="documents-container">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className={`document-card ${expandedDoc === doc.id ? 'expanded' : ''}`}
            onClick={() => setExpandedDoc(expandedDoc === doc.id ? null : doc.id)}
          >
            <div className="document-stamp">
              <div className="stamp-text">{doc.classification}</div>
            </div>

            <div className="document-header">
              <h3 className="document-title">{doc.title}</h3>
              <span className="document-date">{doc.date}</span>
            </div>

            <div className="document-preview">
              <p>{doc.preview}</p>
            </div>

            {expandedDoc === doc.id && (
              <div className="document-content-expanded">
                <div className="document-data">
                  <div className="data-item">
                    <span className="label">Classification:</span>
                    <span className="value">{doc.classification}</span>
                  </div>
                  <div className="data-item">
                    <span className="label">Date:</span>
                    <span className="value">{doc.date}</span>
                  </div>
                </div>

                <div className="document-body">
                  <p>{doc.content}</p>
                </div>

                
              </div>
            )}

            <div className="document-footer-icon">
              <span className="icon">{expandedDoc === doc.id ? '−' : '+'}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  )
}

export default Document