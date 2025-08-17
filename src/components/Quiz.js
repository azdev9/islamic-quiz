import React, { useState } from "react";
import { questions } from "../data/questions";
import '../styles/styles.css';

const Quiz = ({ category, onExit }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [clickedAnswer, setClickedAnswer] = useState(null);

  const categoryQuestions = questions[category] || [];

  const handleAnswer = (index) => {
    if (answered) return;

    setClickedAnswer(index);
    if (index === categoryQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    setAnswered(true);

    if (currentQuestion < categoryQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
        setAnswered(false);
        setClickedAnswer(null);
      }, 1000);
    } else {
      setTimeout(() => {
        setShowResult(true);
      }, 1000);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setAnswered(false);
    setClickedAnswer(null);
  };

  const getButtonClass = (index) => {
    let buttonClass = "option-button";
    if (answered) {
      if (index === categoryQuestions[currentQuestion].correct) {
        buttonClass += " correct";
      } else if (index === clickedAnswer) {
        buttonClass += " incorrect";
      }
    }
    return buttonClass;
  };

  if (!categoryQuestions.length) {
    return (
      <>
        <div className="exit-button-container">
          <button onClick={onExit} className="exit-button" aria-label="الخروج إلى الصفحة الرئيسية">
            خروج
          </button>
        </div>
        <div className="quiz-container">خطأ: لا توجد أسئلة متاحة لهذه الفئة.</div>
      </>
    );
  }

  return (
    <>
      <div className="exit-button-container">
        <button onClick={onExit} className="exit-button" aria-label="الخروج إلى الصفحة الرئيسية">
          خروج
        </button>
      </div>
      <div className="quiz-container">
        {!showResult ? (
          <div>
            <p>السؤال {currentQuestion + 1} من {categoryQuestions.length}</p>
            {categoryQuestions[currentQuestion] && (
              <>
                <h2>{categoryQuestions[currentQuestion].question}</h2>
                <div>
                  {categoryQuestions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      className={getButtonClass(index)}
                      disabled={answered}
                      aria-label={`الخيار ${option}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <p className="explanation">
                  {answered ? categoryQuestions[currentQuestion].explanation : ""}
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="result-container">
            <h2>نتيجتك: {score}/{categoryQuestions.length}</h2>
            <button onClick={handleRestart} className="restart-button">
              إعادة المحاولة
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Quiz;