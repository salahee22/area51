import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


import HeroSec from './Components/Navbar/HeroSec/HeroSec'
import Navbar from './Components/Navbar/Navbar'
import Final from './Components/Navbar/Final/Final'
import AlienQuiz from './Components/Navbar/Quiz/QuizAlien'
import Hero1 from './Components/Navbar/Hero1/Hero1'
import Document from './Components/Navbar/Document/Document'
import Animation from './Components/Navbar/Animation/Animation'
import Time from './Components/Navbar/Time/Time'
import Temoinage from './pages/Temoinage'

import { Routes, Route, useNavigate } from 'react-router-dom'

import { useRef } from 'react'
import QuizAlien from './Components/Navbar/Quiz/QuizAlien'

function App() {
  const sectionRefs = {  
    hero: useRef(null),
    question: useRef(null),
    evidence: useRef(null),
    final: useRef(null),
  };  

  const navigate = useNavigate();  
  const handleNavigate = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  } 

  

  return (
    <>
      <Routes>
        <Route path="/" element={<>
          <Navbar onNavigate={handleNavigate} />
          <Animation />
          <Hero1 onNavigate={handleNavigate} />
          <HeroSec onNavigate={handleNavigate} />
          <Document />
          <Time />
          <QuizAlien/>
          <Final />
        </>} />
        <Route path="/temoignages" element={<Temoinage />} />
      </Routes>
            </>
    
  )
}

export default App