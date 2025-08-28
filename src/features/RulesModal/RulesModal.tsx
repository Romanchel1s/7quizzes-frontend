import { useTranslation } from "react-i18next";

import Rules from "src/entities/rules/ui/Rules";

import "./RulesModal.css";

const RulesModal = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h1 className="rules-modal--title">{t("game_rules")}</h1>
      <Rules />
    </div>
  );
};

export default RulesModal;
