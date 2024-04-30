import { GET_RULES } from "src/entities/rules/models/rulesActions";

interface RulesState {
  rules: string;
}

const initialState: RulesState = {
  rules: "huy",
};

export const rulesReducer = (
  state = initialState,
  action: { type: string; payload: string }
) => {
  switch (action.type) {
    case GET_RULES:
      return {
        ...state,
        rules: action.payload,
      };
    default:
      return state;
  }
};

export default rulesReducer;
