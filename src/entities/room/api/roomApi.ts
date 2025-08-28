import {
  get,
  post,
  postWithTokenAndWithoutResponse,
} from "src/shared/api/fetcher";

const url = import.meta.env.VITE_URL;

export const fetchRooms = async () => {
  return get(`${url}/api/rooms`);
};

export const createRoom = async (roomName: string) => {
  const requestBody = {
    roomName: roomName,
  };

  return post(`${url}/api/rooms`, requestBody);
};

export const joinRoom = async (roomId: string) => {
  return postWithTokenAndWithoutResponse(`${url}/api/rooms/${roomId}/join`, {});
};

export const getRoom = async (roomId: string) => {
  return get(`${url}/api/rooms/${roomId}`);
};

export const leaveRoom = async () => {
  return postWithTokenAndWithoutResponse(`${url}/api/rooms/leave`, {});
};
