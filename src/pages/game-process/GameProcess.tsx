import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { RootState } from "src/app/store";
import { getQuestion } from "src/entities/question/models/questionAction";
import QuestionCard from "src/widget/question-card/QuestionCard";

const GameProcess = () => {
  const questionData = useSelector((state: RootState) => state.questionReducer);
  const game = useSelector((state: RootState) => state.gameReducer);
  const roomId = useSelector(
    (state: RootState) => state.roomReducer.currentRoomId
  );
  const dispatch = useDispatch();
  const [isFetched, setIsFetched] = useState(false);

  useEffect(() => {
    if (!isFetched && game.status == "IN_PROGRESS") {
      const getQ = getQuestion(roomId, game.questionId, 0);
      getQ(dispatch);
      setIsFetched(true);
    }
  }, [game.status, roomId, game.questionId, dispatch, isFetched]);
  return (
    <>
      <QuestionCard
        questionNumber={questionData.questionNumber || 0}
        score={questionData.score}
        description={questionData?.questionText || ""}
        answers={questionData?.answersList || []}
      />
    </>
  );
};

export default GameProcess;
