import { Dispatch } from "redux";

import { get, postWithoutToken } from "src/shared/api/fetcher";

const url = import.meta.env.VITE_URL;
export const SET_AUTHORIZED = "SET_AUTHORIZED";

export const setAuthorized = () => {
  return async (dispatch: Dispatch, email: string, password: string) => {
    const data = {
      email: email,
      password: password,
    };
    const response = await postWithoutToken(`${url}/api/signin`, data);

    localStorage.setItem("token", response.accessToken);

    const userResponse = await get(`${url}/api/whoami`);

    dispatch({
      type: SET_AUTHORIZED,
      authorized: true,
      userName: userResponse.name,
      playerId: userResponse.playerId,
    });
  };
};
