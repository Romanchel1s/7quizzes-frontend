import Rules from "src/entities/rules/ui/Rules";

import "./RulesModal.css";

const RulesModal = () => {
  return (
    <div>
      <h1 className="rules-modal--title">Game Rules</h1>
      <Rules />
    </div>
  );
};

export default RulesModal;
