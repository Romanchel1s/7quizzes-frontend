import { get, post, postWithoutResponse } from "src/shared/api/fetcher";

const url = import.meta.env.VITE_URL;

export const fetchQuestionDataApi = async (
  roomId: string | null,
  questionId: string | null
) => {
  return get(`${url}/api/rooms/${roomId}/game/question/${questionId}`);
};

export const fetchFirstQestion = async (
  uuid: string | null,
  playerId: string
) => {
  const data = {
    playerId: playerId,
  };

  return post(`${url}/api/rooms/${uuid}/game/start`, data);
};

export const postAnswer = async (
  roomId: string,
  questionId: string,
  answerId: string,
  playerId: string
) => {
  const data = {
    answerId: answerId,
    playerId: playerId,
  };

  return post(
    `${url}/api/rooms/${roomId}/game/question/${questionId}/answer`,
    data
  );
};

export const signUp = async (email: string, password: string, name: string) => {
  const data = {
    email: email,
    name: name,
    password: password,
  };
  return postWithoutResponse(`${url}/api/signup`, data);
};
