import { get, postWithoutResponse } from "src/shared/api/fetcher";

const url = import.meta.env.VITE_URL;

export const signUp = async (email: string, password: string, name: string) => {
  const data = {
    email: email,
    name: name,
    password: password,
  };
  return postWithoutResponse(`${url}/api/signup`, data);
};

export const getGame = async (roomId: string) => {
  return get(`${url}/api/rooms/${roomId}/game`);
};
