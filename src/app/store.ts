import {
  applyMiddleware,
  combineReducers,
  legacy_createStore as createStore,
} from "redux";
import { thunk } from "redux-thunk";

import questionReducer from "src/entities/question/models/questionReducer";
import { rulesReducer } from "src/entities/rules/models/rulesReducer";

const rootReducer = combineReducers({
  rulesReducer: rulesReducer,
  questionReducer: questionReducer,
});

export const store = createStore(rootReducer, {}, applyMiddleware(thunk));

export type RootState = ReturnType<typeof rootReducer>;

export default store;
