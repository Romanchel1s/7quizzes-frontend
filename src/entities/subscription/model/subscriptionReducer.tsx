import { START_SUBSCRIPTION, STOP_SUBSCRIPTION } from "./subscriptionAction";

const initialState = {
  isSubscribed: true,
};

const subscriptionReducer = (
  state = initialState,
  action: { type: string }
) => {
  switch (action.type) {
    case START_SUBSCRIPTION:
      return { ...state, isSubscribed: true };
    case STOP_SUBSCRIPTION:
      return { ...state, isSubscribed: false };
    default:
      return state;
  }
};

export default subscriptionReducer;
