import { useState } from "react";

import ChooseAnswer from "../../features/choose-answer/ChooseAnswer";
import Button from "../../shared/ui/button/Button";

import "./QuestionCard.css";

type QuestionCardProps = {
  questionNumber: number;
  points: number;
  description: string;
  answers: string[];
};

const handleClick = () => {
  alert("Answer is accepted");
};

const QuestionCard = ({
  questionNumber,
  points,
  description,
  answers,
}: QuestionCardProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState("");
  return (
    <div className="question-card">
      <div className="question-card__wrapper">
        <header className="question-card__header">
          <h2 className="question-card__title">Question {questionNumber}</h2>
          <p className="question--card_points">Points: {points}</p>
        </header>
        <main className="question-card__main">
          <p className="question-card__description">{description}</p>
          <ChooseAnswer
            setSelectedAnswer={setSelectedAnswer}
            answers={answers}
            selectedAnswer={selectedAnswer}
          />
          <Button
            className="answer-button"
            disabled={!selectedAnswer}
            onClick={handleClick}
          >
            Answer
          </Button>
        </main>
      </div>
    </div>
  );
};

export default QuestionCard;
