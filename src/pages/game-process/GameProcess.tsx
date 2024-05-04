import { useSelector } from "react-redux";

import { RootState } from "src/app/store";
import QuestionCard from "src/widget/question-card/QuestionCard";

const GameProcess = () => {
  const questionD = useSelector((state: RootState) => state.questionReducer);

  return (
    <>
      <QuestionCard
        questionNumber={questionD.questionNumber || 0}
        score={questionD.score}
        description={questionD?.questionText || ""}
        answers={questionD?.answersList || []}
      />
    </>
  );
};

export default GameProcess;
