import "./QuestionCard.css";

import AnswerQuestion from "../../features/answer-question/AnswerQuestion";
import ChooseAnswer from "../../features/choose-answer/ChooseAnswer";

type QuestionCardProps = {
  questionNumber: number;
  points: number;
  description: string;
};

const QuestionCard = ({
  questionNumber,
  points,
  description,
}: QuestionCardProps) => {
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
            answers={["Answer 1", "Answer 2", "Answer 3", "Answer 4"]}
          />
          <AnswerQuestion />
        </main>
      </div>
    </div>
  );
};

export default QuestionCard;
