import { get, post } from "src/shared/api/fetcher";

const url = import.meta.env.VITE_URL;

export const fetchRooms = async () => {
  return get(`${url}/api/rooms`);
};

export const createRoom = async (playerId: string, roomName: string) => {
  const requestBody = {
    playerId: playerId,
    roomName: roomName,
  };

  return post(`${url}/api/rooms`, requestBody);
};
