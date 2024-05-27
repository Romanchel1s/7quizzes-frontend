import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { RootState } from "src/app/store";
import { getGameStatus } from "src/entities/game/model/gameAction";
import { clearQuestionData } from "src/entities/question/models/questionAction";
import { leaveRoom } from "src/entities/room/api/roomApi";
import Button from "src/shared/ui/button/Button";

import "./GameFinishCard.css";

const GameFinishCard = () => {
  const dispatch = useDispatch();
  const clear = clearQuestionData();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const game = useSelector((state: RootState) => state.gameReducer);
  const roomId = useSelector(
    (state: RootState) => state.roomReducer.currentRoomId
  );
  const getGame = getGameStatus();

  const chooseRoom = async () => {
    await leaveRoom();
    await getGame(dispatch, roomId);
    await clear(dispatch);
    navigate("/");
  };
  const playAgain = async () => {
    navigate("/rules");
  };
  return (
    <div className="game-finish-card">
      <h1 className="game-finish-card--title">{t("Game finished")}</h1>
      <table className="game-finish-card--table">
        <thead>
          <tr>
            <th>Player</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {game.playersScore.map((player, index) => (
            <tr key={index}>
              <td>{player.name}</td>
              <td>{player.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Button
        className="game-finish-button"
        disabled={false}
        onClick={playAgain}
      >
        Play again
      </Button>
      <Button
        className="game-finish-button__choose"
        disabled={false}
        onClick={chooseRoom}
      >
        Choose room
      </Button>
    </div>
  );
};

export default GameFinishCard;
