import QuestionCard from "../../widget/question-card/QuestionCard";

const GameProcess = () => {
  return (
    <>
      <QuestionCard
        questionNumber={1}
        points={0}
        description="Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat?"
        answers={["1", "2", "3"]}
      />
    </>
  );
};

export default GameProcess;
