import { useSelector } from "react-redux";

import { RootState } from "src/app/store";

import "./Rules.css";

type RulesProps = {
  className?: string;
};

const Rules = ({ className = "" }: RulesProps) => {
  const text = useSelector((state: RootState) => state.rulesReducer.rules);

  return <p className={`rule-card--text ${className}`}>{text}</p>;
};

export default Rules;
