import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { RootState } from "src/app/store";
import { startGame } from "src/entities/question/api/questionApi";
import { getRules } from "src/entities/rules/models/rulesActions";
import Rules from "src/entities/rules/ui/Rules";
import Loader from "src/features/loader/Loader";
import Button from "src/shared/ui/button/Button";

import "./GameRulesCard.css";

const GameRulesCard = () => {
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const rule = getRules();
  const roomR = useSelector((state: RootState) => state.roomReducer);
  const roomId = roomR.currentRoomId;
  const ownerId = roomR.currentRoomOwnerId;
  const playerId = useSelector(
    (state: RootState) => state.userReducer.playerId
  );

  const startGameClick = async () => {
    try {
      if (playerId === ownerId) {
        await startGame(roomId);
        navigate("/game");
      } else {
        navigate("/game");
      }
    } catch (error) {
      console.error("Ошибка при запуске игры:", error);
    }
  };

  useEffect(() => {
    setLoading(true);
    rule(dispatch);
    setLoading(false);
  }, [dispatch, rule]);

  return (
    <div className="rule-card">
      {loading ? <Loader /> : null}
      <h1 className="rule-card--title">{t("Game Rules")}</h1>
      <div className="rule-card--wrapper">
        <Rules />
      </div>
      <Button
        className="rule-card--button"
        disabled={false}
        onClick={() => {
          startGameClick();
        }}
      >
        {t("Start")}
      </Button>
    </div>
  );
};

export default GameRulesCard;
