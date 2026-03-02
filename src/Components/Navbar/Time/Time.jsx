import React from 'react'
import { useState } from 'react'
import './Time.css'

function Time() {
    const [expandedIndex, setExpandedIndex] = useState(null);

 const timelineEvents = [
  {
    year: 1947,
    title: 'Roswell Incident',
    description: 'Something crashes in Roswell. The army says weather balloon — but nobody believes it.',
    details: 'Weird metal, strange debris, and a cover-up that lasted decades.'
  },
  {
    year: 1954,
    title: 'Eisenhower Briefing',
    description: 'President Eisenhower disappears for one night. Some say he met aliens.',
    details: 'Rumours of a secret deal between the U.S. government and extraterrestrials.'
  },
  {
    year: 1961,
    title: 'Betty and Barney Hill',
    description: 'A couple driving at night loses 2 hours of memory. They both say aliens took them.',
    details: 'Under hypnosis, they described the same ship, the same aliens, the same tests.'
  },
  {
    year: 1997,
    title: 'Phoenix Lights',
    description: 'Thousands of people see a huge silent object fly over Phoenix. The government stays quiet.',
    details: 'Bigger than a football stadium. No sound. No explanation. Ever.'
  },
  {
    year: 2004,
    title: 'Nimitz Incident',
    description: 'Navy pilots chase a tic-tac shaped object in the sky. It moves like nothing they\'ve ever seen.',
    details: 'No wings. No engine. Disappears in seconds. The military confirmed it was real.'
  },
  {
    year: 2021,
    title: 'Pentagon UFO Report',
    description: 'The U.S. government admits 144 UFO sightings by military pilots. No explanation.',
    details: 'First time they officially say — we don\'t know what these things are.'
  },
]
  return (
    <div>
        <section id="timeline" className="timeline-section">
      <h2 className="timeline-title">Historical Timeline</h2>
      <p className="timeline-subtitle">Key events in the search for truth</p>
      
      <div className="timeline-container">
        {timelineEvents.map((event, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <button
                className={`timeline-header ${expandedIndex === index ? 'expanded' : ''}`}
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <div className="timeline-year">{event.year}</div>
                <div className="timeline-title-small">{event.title}</div>
              </button>
              
              {expandedIndex === index && (
                <div className="timeline-body">
                  <p className="timeline-description">{event.description}</p>
                  <p className="timeline-details">{event.details}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  )
}

export default Time