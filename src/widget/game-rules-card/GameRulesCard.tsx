import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

import Loader from "../../features/loader/Loader";
import Button from "../../shared/ui/button/Button";

import "./GameRulesCard.css";

const GameRulesCard = () => {
  const [rules, setRules] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const uuid = uuidv4();

  const fetchQuestionId = async () => {
    await fetch(`http://purtov.ws/api/rooms/${uuid}/game/start`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        console.log(data.questionId);
        localStorage.setItem("questionId", data.questionId.toString());
        localStorage.setItem("roomId", uuid);
      })
      .catch((error) => {
        console.error("Произошла ошибка:", error);
      });
  };

  const startGame = async () => {
    await fetchQuestionId();
  };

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
      <Button
        className="rule-card--button"
        disabled={false}
        onClick={() => {
          startGame();
          navigate("/game");
        }}
      >
        Start
      </Button>
    </div>
  );
};

export default GameRulesCard;
