import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { clearQuestionData } from "src/entities/question/models/questionAction";
import Button from "src/shared/ui/button/Button";

import "./GameFinishCard.css";

type GameFinishProps = {
  score: number;
};

const GameFinishCard = ({ score }: GameFinishProps) => {
  const dispatch = useDispatch();
  const clear = clearQuestionData();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const onClick = async () => {
    await clear(dispatch);
    navigate("/");
  };
  return (
    <div className="game-finish-card">
      <h1 className="game-finish-card--title">{t("Game finished")}</h1>
      <p className="game-finish-card--text">{t("score_text", { score })}</p>
      <Button className="game-finish-button" disabled={false} onClick={onClick}>
        Play again
      </Button>
    </div>
  );
};

export default GameFinishCard;
