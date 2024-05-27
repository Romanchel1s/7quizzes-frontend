import {
  applyMiddleware,
  combineReducers,
  legacy_createStore as createStore,
} from "redux";
import { thunk } from "redux-thunk";

import { errorReducer } from "src/entities/errors/models/errorReducer";
import gameReducer from "src/entities/game/model/gameReducer";
import { questionReducer } from "src/entities/question/models/questionReducer";
import { roomReducer } from "src/entities/room/models/roomReducer";
import { rulesReducer } from "src/entities/rules/models/rulesReducer";
import subscriptionReducer from "src/entities/subscription/model/subscriptionReducer";
import { userReducer } from "src/entities/user/ models/userReducer";

const rootReducer = combineReducers({
  roomReducer: roomReducer,
  rulesReducer: rulesReducer,
  questionReducer: questionReducer,
  userReducer: userReducer,
  errorReducer: errorReducer,
  gameReducer: gameReducer,
  subscriptionReducer: subscriptionReducer,
});

export const store = createStore(rootReducer, {}, applyMiddleware(thunk));

export type RootState = ReturnType<typeof rootReducer>;

export default store;
