import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  fetchQuestionDataApi,
  postAnswer,
} from "src/entities/game/api/gameApi";
import { fetchAnswerData } from "src/entities/game/api/gameApi.mock";
import ChooseAnswer from "src/features/choose-answer/ChooseAnswer";
import Loader from "src/features/loader/Loader";
import Button from "src/shared/ui/button/Button";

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
  const [isLoading, setIsLoading] = useState(false);
  const useFeature: boolean = import.meta.env.VITE_MOCKED === "true";

  const sendAnswer = (roomId: string, questionId: string, answerId: string) => {
    setIsLoading(true);
    if (useFeature) {
      fetchAnswerData()
        .then((data) => {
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
        })
        .finally(() => setIsLoading(false));
    } else {
      postAnswer(roomId, questionId, answerId)
        .then((data) => {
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
        })
        .finally(() => setIsLoading(false));
    }
  };

  const handleClickFetch = () => {
    sendAnswer(roomId, questionId, selectedAnswerId);
  };

  const handleClick = () => {
    if (nextQuestionId === "END") {
      localStorage.setItem("finalScore", points.toString());
      navigate("/finish");
    } else {
      setIsLoading(true);
      fetchQuestionDataApi(roomId, nextQuestionId)
        .then((data) => {
          if (data) {
            setQuestionData(data);
            setQuestionNumber(questionNumber + 1);
          }
        })
        .catch((error) => {
          console.error("Произошла ошибка:", error);
        })
        .finally(() => setIsLoading(false));
    }
  };

  return (
    <div className="question-card">
      <div className="question-card__wrapper">
        <header className="question-card__header">
          <h2 className="question-card__title">Question {questionNumber}</h2>
          <p className="question--card_points">Points: {points}</p>
        </header>
        {isLoading ? <Loader></Loader> : null}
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
