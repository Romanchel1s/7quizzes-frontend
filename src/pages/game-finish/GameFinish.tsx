import GameFinishCard from "../../widget/game-finish-card/GameFinishCard";

const GameFinish = () => {
  const score = localStorage.getItem("finalScore");
  return (
    <>
      <GameFinishCard score={score?.toString()}></GameFinishCard>
    </>
  );
};

export default GameFinish;
