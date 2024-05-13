import { v4 as uuidv4 } from "uuid";

import {
  SET_CURRENT_ROOM,
  SET_ROOMS,
} from "src/entities/room/models/roomAction";

interface Room {
  roomId: string;
  roomName: string;
}

interface RoomState {
  rooms: Room[];
  playerId: string;
  currentRoomId: string;
}

const id = uuidv4();

const initialState: RoomState = {
  rooms: [],
  playerId: id,
  currentRoomId: "null",
};

export const roomReducer = (
  state = initialState,
  action: {
    type: string;
    rooms: Room[];
    currentRoomId: string;
  }
) => {
  switch (action.type) {
    case SET_ROOMS:
      return {
        ...state,
        rooms: action.rooms,
      };
    case SET_CURRENT_ROOM:
      return {
        ...state,
        currentRoomId: action.currentRoomId,
      };
    default:
      return state;
  }
};
