import {
  applyMiddleware,
  combineReducers,
  legacy_createStore as createStore,
} from "redux";
import { thunk } from "redux-thunk";

import { rulesReducer } from "src/entities/rules/models/rulesReducer";

const rootReducer = combineReducers({
  rulesReducer: rulesReducer, // Добавляем новый редьюсер
  // Другие редьюсеры...
});

export const store = createStore(rootReducer, {}, applyMiddleware(thunk));

export type RootState = ReturnType<typeof rootReducer>;

export default store;
