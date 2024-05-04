import { Dispatch } from "redux";
import { v4 as uuidv4 } from "uuid";

import {
  fetchFirstQestion,
  fetchQuestionDataApi,
  postAnswer,
} from "src/entities/game/api/gameApi";
import {
  fetchAnswerData,
  fetchQuestionData,
} from "src/entities/game/api/gameApi.mock";

export const SET_FIRST_QUESTION = "SET_FIRST_QUESTION";
export const ANSWER_QUESTION = "ANSWER_QUESTION";
export const SET_QUESTION = "SET_QUESTION";
export const CLEAR_QUESTION = "CLEAR_QUESTIOn";
const useFeature: boolean = import.meta.env.VITE_MOCKED === "true";

export const getFirstQuestion = () => {
  const uuid = uuidv4();
  return async (dispatch: Dispatch) => {
    try {
      if (useFeature) {
        const questionData = await fetchQuestionData();
        dispatch({
          type: SET_FIRST_QUESTION,
          questionId: questionData.questionId,
          roomId: uuid,
          questionText: questionData.questionText,
          answersList: questionData.answersList,
        });
      } else {
        const data = await fetchFirstQestion(uuid);
        const questionData = await fetchQuestionDataApi(uuid, data.questionId);
        dispatch({
          type: SET_FIRST_QUESTION,
          questionId: questionData.questionId,
          roomId: uuid,
          questionText: questionData.questionText,
          answersList: questionData.answersList,
        });
        console.log(data);
      }
    } catch (error) {
      console.error("Ошибка при получении правил:", error);
    }
  };
};

export const clearQuestionData = () => {
  return async (dispatch: Dispatch) => {
    try {
      dispatch({
        type: CLEAR_QUESTION,
        questionId: "",
        roomId: "",
        questionText: "",
        answersList: [],
        correctAnswerId: "",
        questionNumber: 1,
        score: 0,
      });
    } catch (error) {
      console.error("Ошибка при очистки правил:", error);
    }
  };
};

export const getQuestion = (
  roomId: string,
  nextQuestionId: string,
  questionNumber: number
) => {
  return async (dispatch: Dispatch) => {
    try {
      const data = await fetchQuestionDataApi(roomId, nextQuestionId);
      dispatch({
        type: SET_QUESTION,
        questionId: data.questionId,
        questionText: data.questionText,
        answersList: data.answersList,
        questionNumber: questionNumber + 1,
      });
    } catch (error) {
      console.error("Ошибка при получении правил:", error);
    }
  };
};

export const answerQuestion = (
  roomId: string,
  questionId: string,
  answerId: string
) => {
  return async (dispatch: Dispatch) => {
    try {
      if (useFeature) {
        const data = await fetchAnswerData();
        dispatch({
          type: ANSWER_QUESTION,
          correctAnswerId: data.correctAnswerId,
          questionId: data.nextQuestionId,
          totalScore: data.totalScore,
        });
      } else {
        const answerData = await postAnswer(roomId, questionId, answerId);
        console.log(answerData);
        console.log(answerData.totalScore);
        dispatch({
          type: ANSWER_QUESTION,
          correctAnswerId: answerData.correctAnswerId,
          questionId: answerData.nextQuestionId,
          score: answerData.totalScore,
        });
      }
    } catch (error) {
      console.error("Ошибка при получении правил:", error);
    }
  };
};
