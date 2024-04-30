import { Dispatch } from "redux";

import { fecthRulesData } from "../api/rulesApi";

export const GET_RULES = "GET_RULES";

export const getRulesData = (rules: string) => {
  return {
    type: GET_RULES,
    payload: rules,
  };
};

export const getRules = () => {
  return async (dispatch: Dispatch) => {
    try {
      const data = await fecthRulesData();
      dispatch({
        type: GET_RULES,
        payload: data.rules,
      });
    } catch (error) {
      console.error("Ошибка при получении правил:", error);
    }
  };
};
