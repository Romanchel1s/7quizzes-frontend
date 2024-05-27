import { Dispatch } from "redux";

import { getGame } from "../api/gameApi";

export const GET_GAME = "GET_GAME";

export const getGameStatus = () => {
  return async (dispatch: Dispatch, roomId: string) => {
    try {
      const data = await getGame(roomId);
      console.log(data);
      dispatch({
        type: GET_GAME,
        status: data.status,
        questionId: data.questionId,
        questionNumber: data.questionNumber,
        questionCount: data.questionCount,
        playersScore: data.playersScore,
      });
    } catch (error) {
      console.error("Error getting game status:", error);
      throw error;
    }
  };
};
