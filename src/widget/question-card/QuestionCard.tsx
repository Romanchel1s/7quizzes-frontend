import { useState } from "react";

import ChooseAnswer from "../../features/choose-answer/ChooseAnswer";
import Button from "../../shared/ui/button/Button";

import "./QuestionCard.css";

type QuestionCardProps = {
  questionNumber: number;
  points: number;
  description: string;
  answers: {
    answerId: string;
    answerText: string;
  }[];
  roomId: string;
  questionId: string;
};

const QuestionCard = ({
  questionNumber,
  points,
  description,
  answers,
  roomId,
  questionId,
}: QuestionCardProps) => {
  const [selectedAnswerId, setSelectedAnswerId] = useState("");
  const [correctAnswerId, setCorretAnswerId] = useState("");
  const [isAnswered, setIsAnswered] = useState(false);

  const sendAnswer = (roomId: string, questionId: string, answerId: string) => {
    const url = `http://purtov.ws/api/rooms/${roomId}/game/question/${questionId}/answer`;

    const data = {
      answerId: answerId,
    };

    console.log(data);

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };

    fetch(url, requestOptions)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Ответ сервера:", data);
        setCorretAnswerId(data.correctAnswerId);
        setIsAnswered(true);
      })
      .catch((error) => {
        console.error("Произошла ошибка:", error);
      });
  };

  const handleClickFetch = () => {
    sendAnswer(roomId, questionId, selectedAnswerId);
  };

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
            setSelectedAnswerId={setSelectedAnswerId}
            answers={answers}
            selectedAnswer={selectedAnswerId}
            correctAnswerId={correctAnswerId}
            isAnswered={isAnswered}
          />
          <Button
            className="answer-button"
            disabled={!selectedAnswerId}
            onClick={handleClickFetch}
          >
            Answer
          </Button>
        </main>
      </div>
    </div>
  );
};

export default QuestionCard;
