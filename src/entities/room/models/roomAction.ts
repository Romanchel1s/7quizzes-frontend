import { Dispatch } from "redux";

import { fetchRooms, getRoom, joinRoom } from "src/entities/room/api/roomApi";

export const SET_ROOMS = "SET_ROOMS";
export const SET_CURRENT_ROOM = "SET_CURRENT_ROOM";

export const getRooms = () => {
  return async (dispatch: Dispatch) => {
    try {
      const data = await fetchRooms();
      dispatch({
        type: SET_ROOMS,
        rooms: data,
      });
    } catch (error) {
      console.error("Error:", error);
    }
  };
};

export const setCurrentRoom = () => {
  return async (dispatch: Dispatch, currentRoomId: string) => {
    try {
      await joinRoom(currentRoomId);
      const data = await getRoom(currentRoomId);
      dispatch({
        type: SET_CURRENT_ROOM,
        currentRoomId: currentRoomId,
        currentRoomOwnerId: data.ownerId,
      });
    } catch (error) {
      console.error("Error:", error);
    }
  };
};
