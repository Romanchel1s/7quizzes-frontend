import Button from "../../shared/ui/button/Button";

import "./ChooseAnswer.css";

type ChooseAnswerProps = {
  answers: string[];
};

const ChooseAnswer = ({ answers }: ChooseAnswerProps) => {
  return (
    <ul className="answer-list">
      {answers.map((answer) => (
        <li key={answer} className="answer-list__item">
          <Button className="answer-list__item-button" disabled={false}>
            {answer}
          </Button>
        </li>
      ))}
    </ul>
  );
};

export default ChooseAnswer;
