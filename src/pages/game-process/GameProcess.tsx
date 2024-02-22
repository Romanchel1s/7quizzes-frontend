import QuestionCard from "../../widget/question-card/QuestionCard";

const GameProcess = () => {
  return (
    <>
      <QuestionCard
        questionNumber={1}
        points={10}
        description="What is the capital of Canada?"
      />
      <QuestionCard
        questionNumber={2}
        points={10}
        description="What is the capital of France?"
      />
      <QuestionCard
        questionNumber={3}
        points={10}
        description="What is the capital of Germany?"
      />
    </>
  );
};

export default GameProcess;
