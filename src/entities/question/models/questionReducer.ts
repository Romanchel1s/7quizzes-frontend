import {
  ANSWER_QUESTION,
  CLEAR_QUESTION,
  SET_FIRST_QUESTION,
  SET_QUESTION,
} from "src/entities/question/models/questionAction";

interface QuestionState {
  questionId: string;
  roomId: string;
  questionText: string;
  answersList: {
    answerId: string;
    answerText: string;
  }[];
  correctAnswerId: string;
  questionNumber: number;
  score: number;
}

interface Answer {
  answerId: string;
  answerText: string;
}

const initialState: QuestionState = {
  questionId: "",
  roomId: "",
  questionText: "",
  answersList: [],
  correctAnswerId: "",
  questionNumber: 1,
  score: 0,
};

export const questionReducer = (
  state = initialState,
  action: {
    type: string;
    questionId: string;
    roomId: string;
    questionText: string;
    answersList: Answer[];
    correctAnswerId: string;
    questionNumber: number;
    score: number;
  }
) => {
  switch (action.type) {
    case SET_FIRST_QUESTION:
      return {
        ...state,
        questionId: action.questionId,
        roomId: action.roomId,
        questionText: action.questionText,
        answersList: action.answersList,
      };
    case ANSWER_QUESTION:
      return {
        ...state,
        correctAnswerId: action.correctAnswerId,
        questionId: action.questionId,
        score: action.score,
      };
    case SET_QUESTION:
      return {
        ...state,
        questionId: action.questionId,
        questionText: action.questionText,
        answersList: action.answersList,
        questionNumber: action.questionNumber,
      };
    case CLEAR_QUESTION:
      return {
        ...state,
        questionId: action.questionId,
        roomId: action.questionText,
        questionText: action.questionText,
        answersList: action.answersList,
        correctAnswerId: action.correctAnswerId,
        questionNumber: action.questionNumber,
        score: action.score,
      };
    default:
      return state;
  }
};

export default questionReducer;
