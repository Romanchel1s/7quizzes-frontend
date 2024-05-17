import { Dispatch } from "redux";

export const SET_ERROR = "SET_ERROR";

export const setError = () => {
  return async (dispatch: Dispatch, statusCode: number) => {
    let errorText = "";
    if (statusCode) {
      switch (statusCode) {
        case 400:
          errorText = "Incorrect data";
          break;
        case 404:
          errorText = "Invalid login or password";
          break;
        case 500:
          errorText = "Server is unavailable";
          break;
        default:
          errorText = "An error occurred";
          break;
      }
      dispatch({
        type: SET_ERROR,
        errorText: errorText,
      });
    }
  };
};

export const clearError = () => {
  return async (dispatch: Dispatch) => {
    dispatch({
      type: SET_ERROR,
      errorText: "",
    });
  };
};
