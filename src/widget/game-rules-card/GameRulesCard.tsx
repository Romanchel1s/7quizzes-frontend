import Button from "../../shared/ui/button/Button";

import "./GameRulesCard.css";

const GameRulesCard = () => {
  return (
    <div className="rule-card">
      <h1 className="rule-card--title">Game Rules</h1>
      <div className="rule-card--wrapper">
        <p className="rule-card--text">
          Players are simultaneously asked a question and given 30 seconds to
          answer. The answer is accepted by the player who first chose the
          answer option. There can be only one correct answer.
        </p>
        <p className="rule-card--text">
          If the answer turned out to be correct, the answering player receives
          points, and the rest of the players do not receive anything, while
          they see the correct answer and the respondent. If the answer turned
          out to be incorrect, then the respondent does not receive an answer
          points and loses the opportunity to choose an option in this round,
          waiting for the others to answer.
        </p>
        <p className="rule-card--text">
          The round ends when one of the players gives the correct answer or the
          time allotted for the answer in this round runs out. The game ends
          when the number of questions expires.
        </p>
      </div>
      <Button className="rule-card--button" disabled={false}>
        Start
      </Button>
    </div>
  );
};

export default GameRulesCard;
