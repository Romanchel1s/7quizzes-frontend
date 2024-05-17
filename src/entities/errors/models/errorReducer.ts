import { SET_ERROR } from "./errorAction";

interface ErrorState {
  errorText: string;
}

const initialState: ErrorState = {
  errorText: "",
};
export const errorReducer = (
  state = initialState,
  action: {
    type: string;
    errorText: string;
  }
) => {
  switch (action.type) {
    case SET_ERROR:
      return {
        ...state,
        errorText: action.errorText,
      };
    default:
      return state;
  }
};

export default errorReducer;
