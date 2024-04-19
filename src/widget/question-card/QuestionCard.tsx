import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ChooseAnswer from "../../features/choose-answer/ChooseAnswer";
import Button from "../../shared/ui/button/Button";

import "./QuestionCard.css";

type QuestionData = {
  questionText: string;
  questionId: string;
  answersList: {
    answerId: string;
    answerText: string;
  }[];
};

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
  setQuestionData: React.Dispatch<
    React.SetStateAction<QuestionData | undefined>
  >;
  setQuestionNumber: React.Dispatch<React.SetStateAction<number>>;
  setPoints: React.Dispatch<React.SetStateAction<number>>;
};

const QuestionCard = ({
  questionNumber,
  points,
  description,
  answers,
  roomId,
  questionId,
  setQuestionData,
  setQuestionNumber,
  setPoints,
}: QuestionCardProps) => {
  const [selectedAnswerId, setSelectedAnswerId] = useState("");
  const [correctAnswerId, setCorretAnswerId] = useState("");
  const [isAnswered, setIsAnswered] = useState(false);
  const [nextQuestionId, setNextQuestionId] = useState("");
  const navigate = useNavigate();

  const sendAnswer = (roomId: string, questionId: string, answerId: string) => {
    const url = `http://purtov.ws/api/rooms/${roomId}/game/question/${questionId}/answer`;

    console.log(questionId);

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
        setPoints(data.totalScore);
        if (data.nextQuestionId !== null) {
          setNextQuestionId(data.nextQuestionId);
        } else {
          setNextQuestionId("END");
        }
      })
      .catch((error) => {
        console.error("Произошла ошибка:", error);
      });
  };

  const handleClickFetch = () => {
    sendAnswer(roomId, questionId, selectedAnswerId);
  };

  const handleClick = () => {
    if (nextQuestionId === "END") {
      localStorage.setItem("finalScore", points.toString());
      navigate("/finish");
    } else {
      fetch(
        `http://purtov.ws/api/rooms/${roomId}/game/question/${nextQuestionId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) => {
          if (data) {
            console.log("Ответ сервера:", data);
            setQuestionData(data);
            setQuestionNumber(questionNumber + 1);
          }
        })
        .catch((error) => {
          console.error("Произошла ошибка:", error);
        });
    }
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
            onClick={isAnswered ? handleClick : handleClickFetch}
          >
            {isAnswered ? "Next" : "Answer"}
          </Button>
        </main>
      </div>
    </div>
  );
};

export default QuestionCard;
