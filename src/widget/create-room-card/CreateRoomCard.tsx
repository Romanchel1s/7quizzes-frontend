import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { RootState } from "src/app/store";
import CloseCross from "src/assets/close-cross.svg?react";
import { createRoom } from "src/entities/room/api/roomApi";
import Button from "src/shared/ui/button/Button";

import "./CreateRoomCard.css";

const useFormField = (initialValue: string = "") => {
  const [value, setValue] = useState(initialValue);
  const [isEmpty, setIsEmpty] = useState(true);
  const onChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value == "") {
      setIsEmpty(true);
      setValue(e.target.value);
    } else {
      setIsEmpty(false);
      setValue(e.target.value);
    }
  }, []);
  return { value, onChange, isEmpty };
};

const CreateRoomCard = () => {
  const roomField = useFormField();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const playerId = useSelector(
    (state: RootState) => state.roomReducer
  ).playerId;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createRoom(playerId, roomField.value);
    navigate("/");
  };

  const onClick = () => {
    navigate("/");
  };
  return (
    <form onSubmit={handleSubmit} className="create-room-card--form">
      <button className="modal-close" onClick={onClick}>
        <CloseCross></CloseCross>
      </button>
      <h1 className="create-room-card--title">{t("Create room")}</h1>

      <label className="create-room-card--label" htmlFor="email">
        {t("Room name")}
      </label>
      <input className="create-room-card--input" type="text" {...roomField} />
      <Button
        className="create-room-card--button"
        type={"submit"}
        disabled={roomField.isEmpty ? true : false}
      >
        {t("Continue")}
      </Button>
    </form>
  );
};

export default CreateRoomCard;
