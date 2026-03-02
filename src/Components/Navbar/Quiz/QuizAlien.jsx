import { useState } from 'react';
import './QuizAlien.css';

 function QuizAlien() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const questions = [
  {
    question: 'What does UFO stand for?',
    options: ['Unidentified Flying Object', 'Unknown Foreign Obstacle', 'Unified Flight Operation', 'Unreal Flying Organism'],
    correct: 0
  },
  {
    question: 'Where did the famous 1947 crash happen?',
    options: ['Las Vegas', 'Roswell', 'Phoenix', 'Area 51'],
    correct: 1
  },
  {
    question: 'What is Area 51?',
    options: ['A public airport', 'A secret military base', 'A space station', 'A NASA museum'],
    correct: 1
  },
  {
    question: 'What shape was the UFO seen in the Nimitz incident?',
    options: ['Triangle', 'Circle', 'Tic-tac', 'Square'],
    correct: 2
  },
  {
    question: 'Which planet do most people imagine aliens come from?',
    options: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
    correct: 2
  },
  {
    question: 'What color are aliens usually shown as in movies?',
    options: ['Blue', 'Red', 'Green', 'Yellow'],
    correct: 2
  },
  {
    question: 'Where is Area 51 located?',
    options: ['Texas', 'Nevada', 'California', 'Arizona'],
    correct: 1
  },
  {
    question: 'How many UFO cases stayed unexplained in Project Blue Book?',
    options: ['201', '401', '601', '701'],
    correct: 3
  },
  {
    question: 'What year did the Phoenix Lights happen?',
    options: ['1987', '1992', '1997', '2001'],
    correct: 2
  },
  {
    question: 'Which government released an official UFO report in 2021?',
    options: ['France', 'Russia', 'USA', 'UK'],
    correct: 2
  },
];

  const handleAnswerClick = (index) => {
    const isCorrect = index === questions[currentQuestion].correct;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: { selected: index, isCorrect }
    });

    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setTimeout(() => setCurrentQuestion(nextQuestion), 300);
    } else {
      setTimeout(() => setShowScore(true), 300);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswers({});
  };

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <section  className="quiz-section">
      <h2 className="quiz-titre">Alien Knowledge Quiz</h2>
      <p className="quiz-subtitle">Test your Area 51 expertise</p>

      <div className="quiz-container">
        {showScore ? (
          <div className="score-container">
            <div className="score-display">
              <h3>Quiz Complete!</h3>
              <div className="score-circle">
                <div className="in-score">
                  <span className="score">{percentage}%</span>
                  <span className="score-text">Correct</span>
                </div>
              </div>
              
  
              <button className="restart-btn" onClick={restartQuiz}>
                Retake Quiz
              </button>
            </div>
          </div>
        ) : (
          <div className="question-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <div className="question-counter">
              Question {currentQuestion + 1} of {questions.length}
            </div>

            <h3 className="question-text">{questions[currentQuestion].question}</h3>

            <div className="options">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className={`option-btn ${
                    selectedAnswers[currentQuestion]?.selected === index
                      ? selectedAnswers[currentQuestion]?.isCorrect
                        ? 'correct'
                        : 'incorrect'
                      : ''
                  }`}
                  onClick={() => !selectedAnswers[currentQuestion] && handleAnswerClick(index)}
                  disabled={!!selectedAnswers[currentQuestion]}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="option-text">{option}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
export default QuizAlien