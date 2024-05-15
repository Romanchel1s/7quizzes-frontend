import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { RootState } from "src/app/store";
import { getRooms, setCurrentRoom } from "src/entities/room/models/roomAction";
import { getRules } from "src/entities/rules/models/rulesActions";

import "./RoomsCard.css";

const RoomsCard = () => {
  const dispatch = useDispatch();
  const getRoom = getRooms();
  const navigate = useNavigate();
  const setRoom = setCurrentRoom();
  const rule = getRules();
  const rooms = useSelector((state: RootState) => state.roomReducer);

  localStorage.setItem(
    "token",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
  );

  useEffect(() => {
    getRoom(dispatch);
    rule(dispatch);
  }, [dispatch, getRoom, rule]);

  return (
    <div className="answer-card">
      <h1 className="answer-card--title">Game rooms</h1>
      <p className="answer-card--text">
        You can join any room or{" "}
        <a href="/create">
          create <br /> your own room
        </a>
      </p>
      <ul className="answer-card--list">
        {rooms.rooms.map((answer) => (
          <li key={answer.roomId} className="answer-card__item">
            <button
              className="answer-card__button"
              onClick={() => {
                setRoom(dispatch, answer.roomId);
                navigate("/rules");
              }}
            >
              {answer.roomName}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RoomsCard;
