import { SET_AUTHORIZED } from "./userAction";

interface UserState {
  authorized: boolean;
  userName: string;
  playerId: string;
}

const initialState: UserState = {
  authorized: false,
  userName: "",
  playerId: "",
};
export const userReducer = (
  state = initialState,
  action: {
    type: string;
    authorized: boolean;
    userName: string;
    playerId: string;
  }
) => {
  switch (action.type) {
    case SET_AUTHORIZED:
      return {
        ...state,
        authorized: action.authorized,
        userName: action.userName,
        playerId: action.playerId,
      };
    default:
      return state;
  }
};

export default userReducer;
