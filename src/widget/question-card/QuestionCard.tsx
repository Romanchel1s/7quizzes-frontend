import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { RootState } from "src/app/store";
import { getGameStatus } from "src/entities/game/model/gameAction";
import {
  answerQuestion,
  getQuestion,
} from "src/entities/question/models/questionAction";
import { leaveRoom } from "src/entities/room/api/roomApi";
import ChooseAnswer from "src/features/choose-answer/ChooseAnswer";
import Loader from "src/features/loader/Loader";
import ScoreBoard from "src/features/score-board/ScoreBoard";
import Timer from "src/features/timer/Timer";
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
  const game = useSelector((state: RootState) => state.gameReducer);
  const roomId = useSelector(
    (state: RootState) => state.roomReducer.currentRoomId
  );
  const answerQ = answerQuestion(
    roomId,
    questionD.questionId,
    selectedAnswerId
  );
  const getQ = getQuestion(
    roomId,
    questionD.questionId,
    questionD.questionNumber
  );
  const getGame = getGameStatus();

  const shouldContinueRef = useRef(true);

  const stopFunction = () => {
    shouldContinueRef.current = false;
  };

  const subscribe = async () => {
    try {
      await getGame(dispatch, roomId);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("ya tut");
      if (shouldContinueRef.current) {
        subscribe();
      }
    } catch (error) {
      alert("The owner left the room");
      await new Promise((resolve) => setTimeout(resolve, 2000));
      stopFunction();
      navigate("/");
    }
  };

  useEffect(() => {
    subscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (game.status == "READY_TO_START") {
      setIsLoading(true);
    } else if (game.status == "IN_PROGRESS") {
      setIsLoading(false);
    } else if (game.status == "FINISHED") {
      stopFunction();
      navigate("/finish");
    }
  }, [game.status, navigate]);

  const sendAnswer = () => {
    setIsLoading(true);
    answerQ(dispatch);
    setIsAnswered(true);
    setIsLoading(false);
  };

  const handleClick = () => {
    if (questionD.questionId == "0") {
      stopFunction();
      navigate("/finish");
    } else {
      setIsLoading(true);
      getQ(dispatch);
      setIsAnswered(false);
      setIsLoading(false);
    }
  };

  const exitRoom = async () => {
    await leaveRoom();
    stopFunction();
    navigate("/");
  };
  return (
    <>
      <div className="question-card">
        {isLoading ? (
          <Loader></Loader>
        ) : (
          <div className="question-card__wrapper">
            <header className="question-card__header">
              <h2 className="question-card__title">
                {" "}
                {t("question_title", { questionNumber })}
              </h2>
              <p className="question--card_points">
                {t("points_text", { score })}
              </p>
            </header>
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
                onClick={isAnswered ? handleClick : sendAnswer}
              >
                {isAnswered ? "Next" : "Answer"}
              </Button>
            </main>
          </div>
        )}
      </div>
      <div className="question-card__info">
        {isLoading ? null : <Timer />}
        <ScoreBoard
          className="question-card__score-board"
          playersScore={game.playersScore}
        />
        {isLoading ? null : (
          <button
            className="question-card__score-board--buton"
            onClick={exitRoom}
          >
            Exit room
          </button>
        )}
      </div>
    </>
  );
};

export default QuestionCard;
