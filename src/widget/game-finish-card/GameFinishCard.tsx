import { useNavigate } from "react-router-dom";

import Button from "src/shared/ui/button/Button";

import "./GameFinishCard.css";

type GameFinishProps = {
  score: string | undefined;
};

const GameFinishCard = ({ score }: GameFinishProps) => {
  const navigate = useNavigate();
  return (
    <div className="game-finish-card">
      <h1 className="game-finish-card--title">Game finished</h1>
      <p className="game-finish-card--text">Score: {score} points</p>
      <Button
        className="game-finish-button"
        disabled={false}
        onClick={() => navigate("/")}
      >
        Play again
      </Button>
    </div>
  );
};

export default GameFinishCard;
