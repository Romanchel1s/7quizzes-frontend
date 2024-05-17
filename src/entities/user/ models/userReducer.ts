import { SET_AUTHORIZED } from "./userAction";

interface UserState {
  authorized: boolean;
  userName: string;
}

const initialState: UserState = {
  authorized: false,
  userName: "",
};
export const userReducer = (
  state = initialState,
  action: {
    type: string;
    authorized: boolean;
    userName: string;
  }
) => {
  switch (action.type) {
    case SET_AUTHORIZED:
      return {
        ...state,
        authorized: action.authorized,
        userName: action.userName,
      };
    default:
      return state;
  }
};

export default userReducer;
