/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/anchor-is-valid */
import { useEffect, useRef } from "react";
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
  const shouldContinueRef = useRef(true);

  const stopFunction = () => {
    shouldContinueRef.current = false;
  };

  const subscribe = async () => {
    try {
      await getRoom(dispatch);
      await new Promise((resolve) => setTimeout(resolve, 3000));
      console.log("ya tut");
      if (shouldContinueRef.current) {
        subscribe();
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    subscribe();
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
                stopFunction();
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
