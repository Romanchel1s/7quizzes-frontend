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
      <header className="question-card__header">
        <h2 className="question-card__title">Question {questionNumber}</h2>
        <p>Points: {points}</p>
      </header>
      <main className="question-card__main">
        <p className="question-card__description">{description}</p>
        <ChooseAnswer answers={["Answer 1", "Answer 2", "Answer 3"]} />
      </main>
      <AnswerQuestion />
    </div>
  );
};

export default QuestionCard;