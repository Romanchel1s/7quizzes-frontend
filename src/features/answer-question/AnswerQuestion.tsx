import Button from "../../shared/ui/button/Button";

import "./AnswerQuestion.css";

const handleClick = () => {
  alert("Answer is accepted");
};

const AnswerQuestion = () => {
  return (
    <Button className="answer-button" disabled={true} onClick={handleClick}>
      Answer
    </Button>
  );
};

export default AnswerQuestion;
