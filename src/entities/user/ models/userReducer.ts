import { SET_AUTHORIZED } from "./userAction";

interface UserState {
  authorized: boolean;
}

const initialState: UserState = {
  authorized: false,
};
export const userReducer = (
  state = initialState,
  action: {
    type: string;
    authorized: boolean;
  }
) => {
  switch (action.type) {
    case SET_AUTHORIZED:
      return {
        ...state,
        authorized: action.authorized,
      };
    default:
      return state;
  }
};

export default userReducer;
