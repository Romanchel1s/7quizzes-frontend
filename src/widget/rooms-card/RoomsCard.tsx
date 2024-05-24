/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/anchor-is-valid */
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();

  useEffect(() => {
    getRoom(dispatch);
    rule(dispatch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNavigate = () => {
    // Ваш код обработчика события
    navigate("/create");
  };

  return (
    <div className="answer-card">
      <h1 className="answer-card--title">{t("Game rooms")}</h1>
      <p className="answer-card--text">
        You can join any room or{" "}
        <a className="answer-card--link" onClick={handleNavigate}>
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
