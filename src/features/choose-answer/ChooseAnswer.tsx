import { Dispatch } from "react";

import NoIcon from "src/assets/healthicons_no.svg?react";
import YesIcon from "src/assets/healthicons_yes.svg?react";

import "./ChooseAnswer.css";

type ChooseAnswerProps = {
  setSelectedAnswerId: Dispatch<React.SetStateAction<string>>;
  selectedAnswer: string;
  correctAnswerId: string;
  isAnswered: boolean;
  answers: {
    answerId: string;
    answerText: string;
  }[];
};

const ChooseAnswer = ({
  answers,
  setSelectedAnswerId,
  selectedAnswer,
  correctAnswerId,
  isAnswered,
}: ChooseAnswerProps) => {
  return (
    <ul className="answer-list">
      {answers.map((answer) => (
        <li key={answer.answerText} className="answer-list__item">
          <div key={answer.answerText}>
            <input
              type="radio"
              className="answer-list__item-input"
              name="answer"
              value={answer.answerText}
              id={answer.answerText}
              onChange={() => {
                setSelectedAnswerId(answer.answerId);
              }}
            />
            <label
              htmlFor={answer.answerText}
              className={`answer-list__item-label ${selectedAnswer === answer.answerId ? "selected-label" : ""} 
              ${correctAnswerId === answer.answerId ? "correct-label" : ""} ${selectedAnswer === answer.answerId && correctAnswerId !== answer.answerId && isAnswered ? "incorrect-label" : ""}`}
            >
              {answer.answerText}
              {selectedAnswer === answer.answerId &&
              correctAnswerId !== answer.answerId &&
              isAnswered ? (
                <NoIcon className="answer-list__item-icon"></NoIcon>
              ) : null}
              {correctAnswerId === answer.answerId ? (
                <YesIcon className="answer-list__item-icon"></YesIcon>
              ) : null}
            </label>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ChooseAnswer;
