import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { getFirstQuestion } from "src/entities/question/models/questionAction";
import { getRules } from "src/entities/rules/models/rulesActions";
import Rules from "src/entities/rules/ui/Rules";
import Loader from "src/features/loader/Loader";
import Button from "src/shared/ui/button/Button";

import "./GameRulesCard.css";

const GameRulesCard = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const rule = getRules();
  const getQ = getFirstQuestion();

  const startGame = async () => {
    await getQ(dispatch);
    navigate("/game");
  };

  useEffect(() => {
    setLoading(true);
    rule(dispatch);
    setLoading(false);
  }, [dispatch, rule]);

  return (
    <div className="rule-card">
      {loading ? <Loader></Loader> : null}
      <h1 className="rule-card--title">Game Rules</h1>
      <div className="rule-card--wrapper">
        <Rules />
      </div>
      <Button
        className="rule-card--button"
        disabled={false}
        onClick={() => {
          startGame();
        }}
      >
        Start
      </Button>
    </div>
  );
};

export default GameRulesCard;
