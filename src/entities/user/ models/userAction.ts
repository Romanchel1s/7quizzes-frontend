import { Dispatch } from "redux";

import { post } from "src/shared/api/fetcher";

const url = import.meta.env.VITE_URL;
export const SET_AUTHORIZED = "SET_AUTHORIZED";

export const setAuthorized = () => {
  console.log("yes");
  return async (dispatch: Dispatch, email: string, password: string) => {
    try {
      const data = {
        email: email,
        password: password,
      };
      const response = await post(`${url}/api/signin`, data);

      localStorage.setItem("token", response.accessToken);

      dispatch({
        type: SET_AUTHORIZED,
        authorized: true,
      });
    } catch (error) {
      dispatch({
        type: SET_AUTHORIZED,
        authorized: false,
      });
      throw error;
    }
  };
};
