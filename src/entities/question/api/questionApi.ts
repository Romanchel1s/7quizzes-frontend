import { get, post } from "src/shared/api/fetcher";

const url = import.meta.env.VITE_URL;

export const startGame = async (roomId: string) => {
  return post(`${url}/api/rooms/${roomId}/game/start`, {});
};

export const fetchQuestion = async (roomId: string, questionId: string) => {
  return get(`${url}/api/rooms/${roomId}/game/question/${questionId}`);
};

export const postAnswer = async (
  roomId: string,
  questionId: string,
  answerId: string
) => {
  const data = {
    answerId: answerId,
  };
  return post(
    `${url}/api/rooms/${roomId}/game/question/${questionId}/answer`,
    data
  );
};
