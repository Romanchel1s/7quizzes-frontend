import { useEffect, useState } from "react";

import Loader from "../../features/loader/Loader";
import Button from "../../shared/ui/button/Button";

import "./GameRulesCard.css";

const GameRulesCard = () => {
  const [rules, setRules] = useState<string>("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    fetch("src/entities/rules/mocks/data.json")
      .then((response) => response.json())
      .then((response: { rules: string }) => {
        setRules(response.rules);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="rule-card">
      {loading ? <Loader></Loader> : null}
      <h1 className="rule-card--title">Game Rules</h1>
      <div className="rule-card--wrapper">
        <p className="rule-card--text">{rules}</p>
      </div>
      <Button className="rule-card--button" disabled={false}>
        Start
      </Button>
    </div>
  );
};

export default GameRulesCard;
