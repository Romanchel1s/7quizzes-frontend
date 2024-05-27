import { GET_GAME } from "./gameAction";

interface PlayerScore {
  playerId: string;
  name: string;
  score: number;
}

interface GameState {
  status: string;
  questionId: string;
  questionNumber: number;
  questionCount: number;
  playersScore: PlayerScore[];
}

const initialState: GameState = {
  status: "",
  questionId: "",
  questionNumber: 0,
  questionCount: 0,
  playersScore: [],
};

export const gameReducer = (
  state = initialState,
  action: {
    type: string;
    status: string;
    questionId: string;
    questionNumber: number;
    questionCount: number;
    playersScore: PlayerScore[];
  }
) => {
  switch (action.type) {
    case GET_GAME:
      return {
        ...state,
        status: action.status,
        questionId: action.questionId,
        questionNumber: action.questionNumber,
        questionCount: action.questionCount,
        playersScore: action.playersScore,
      };
    default:
      return state;
  }
};

export default gameReducer;
