import { Dispatch } from "redux";

import { fetchRooms } from "src/entities/room/api/roomApi";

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
      dispatch({
        type: SET_CURRENT_ROOM,
        currentRoomId: currentRoomId,
      });
    } catch (error) {
      console.error("Error:", error);
    }
  };
};
