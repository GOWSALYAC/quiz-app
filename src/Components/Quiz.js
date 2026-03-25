import { useState } from "react";
import questions from "../data/questions";

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div>
      {showResult ? (
        <h2>Your Score: {score}</h2>
      ) : (
        <div>
          <h2>{questions[current].question}</h2>

          {questions[current].options.map((opt, index) => (
            <button key={index} onClick={() => handleAnswer(opt)}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Quiz;