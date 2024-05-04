import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { clearQuestionData } from "src/entities/question/models/questionAction";
import Button from "src/shared/ui/button/Button";

import "./GameFinishCard.css";

type GameFinishProps = {
  score: string | undefined;
};

const GameFinishCard = ({ score }: GameFinishProps) => {
  const dispatch = useDispatch();
  const clear = clearQuestionData();
  const navigate = useNavigate();

  const onClick = async () => {
    await clear(dispatch);
    navigate("/");
    console.log("clear");
  };
  return (
    <div className="game-finish-card">
      <h1 className="game-finish-card--title">Game finished</h1>
      <p className="game-finish-card--text">Score: {score} points</p>
      <Button className="game-finish-button" disabled={false} onClick={onClick}>
        Play again
      </Button>
    </div>
  );
};

export default GameFinishCard;
