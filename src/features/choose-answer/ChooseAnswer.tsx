import { Dispatch } from "react";

import "./ChooseAnswer.css";

type ChooseAnswerProps = {
  setSelectedAnswer: Dispatch<React.SetStateAction<string>>;
  answers: string[];
};

const ChooseAnswer = ({ answers, setSelectedAnswer }: ChooseAnswerProps) => {
  return (
    <ul className="answer-list">
      {answers.map((answer) => (
        <li key={answer} className="answer-list__item">
          <div key={answer}>
            <input
              type="radio"
              className="answer-list__item-input"
              name="answer"
              value={answer}
              id={answer}
              onChange={(e) => {
                setSelectedAnswer(e.target.value);
              }}
            />
            <label htmlFor={answer} className="answer-list__item-label">
              {answer}
            </label>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ChooseAnswer;
