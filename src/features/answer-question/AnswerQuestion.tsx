import { useTranslation } from "react-i18next";

import Button from "src/shared/ui/button/Button";

import "./AnswerQuestion.css";

const handleClick = () => {
  alert("Answer is accepted");
};

const AnswerQuestion = () => {
  const { t } = useTranslation("answer-question");
  return (
    <Button className="answer-button" disabled={false} onClick={handleClick}>
      {t("answer")}
    </Button>
  );
};

export default AnswerQuestion;
