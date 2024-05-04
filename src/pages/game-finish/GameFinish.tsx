import { useSelector } from "react-redux";

import { RootState } from "src/app/store";
import GameFinishCard from "src/widget/game-finish-card/GameFinishCard";

// todo: clear question store

const GameFinish = () => {
  const score = useSelector((state: RootState) => state.questionReducer.score);

  return (
    <>
      <GameFinishCard score={score.toString()}></GameFinishCard>
    </>
  );
};

export default GameFinish;
