import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { RootState } from "src/app/store";
import {
  answerQuestion,
  getQuestion,
} from "src/entities/question/models/questionAction";
import ChooseAnswer from "src/features/choose-answer/ChooseAnswer";
import Loader from "src/features/loader/Loader";
import Button from "src/shared/ui/button/Button";

import "./QuestionCard.css";

type QuestionCardProps = {
  questionNumber: number;
  score: number;
  description: string;
  answers: {
    answerId: string;
    answerText: string;
  }[];
};

const QuestionCard = ({
  questionNumber,
  score,
  description,
  answers,
}: QuestionCardProps) => {
  const [selectedAnswerId, setSelectedAnswerId] = useState("");
  const [isAnswered, setIsAnswered] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const questionD = useSelector((state: RootState) => state.questionReducer);
  const roomR = useSelector((state: RootState) => state.roomReducer);

  const sendAnswer = () => {
    const answerQ = answerQuestion(
      questionD.roomId,
      questionD.questionId,
      selectedAnswerId,
      roomR.playerId
    );
    setIsLoading(true);
    answerQ(dispatch);
    setIsAnswered(true);
    setIsLoading(false);
  };

  const handleClickFetch = () => {
    sendAnswer();
  };

  const handleClick = () => {
    const getQ = getQuestion(
      questionD.roomId,
      questionD.questionId,
      questionD.questionNumber
    );
    if (questionD.questionId == null) {
      navigate("/finish");
    } else {
      setIsLoading(true);
      getQ(dispatch);
      setIsAnswered(false);
      setIsLoading(false);
    }
  };
  return (
    <div className="question-card">
      <div className="question-card__wrapper">
        <header className="question-card__header">
          <h2 className="question-card__title">
            {" "}
            {t("question_title", { questionNumber })}
          </h2>
          <p className="question--card_points">
            {t("points_text", { score })}
            {score}
          </p>
        </header>
        {isLoading ? <Loader></Loader> : null}
        <main className="question-card__main">
          <p className="question-card__description">{description}</p>
          <ChooseAnswer
            setSelectedAnswerId={setSelectedAnswerId}
            answers={answers}
            selectedAnswer={selectedAnswerId}
            correctAnswerId={questionD.correctAnswerId}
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
