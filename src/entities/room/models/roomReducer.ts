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
  currentRoomId: string;
  currentRoomOwnerId: string;
}

const initialState: RoomState = {
  rooms: [],
  currentRoomId: "",
  currentRoomOwnerId: "",
};

export const roomReducer = (
  state = initialState,
  action: {
    type: string;
    rooms: Room[];
    currentRoomId: string;
    currentRoomOwnerId: string;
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
        currentRoomOwnerId: action.currentRoomOwnerId,
      };
    default:
      return state;
  }
};
