import { useState } from "react";

import Modal from "src/shared/ui/modal-window-card/ModalWindow";

import "./ModalButton.css";

type ModalProps = {
  buttonText: string;
  modalContent: React.ReactNode;
  className?: string;
};
const ModalButton = ({ buttonText, modalContent, className }: ModalProps) => {
  const [isModalVisible, setModalVisible] = useState(false);

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <div>
      <button className={`modal-button ${className}`} onClick={openModal}>
        {buttonText}
      </button>{" "}
      {/* Кнопка, которая открывает модальное окно */}
      <Modal visible={isModalVisible} onClick={closeModal}>
        {modalContent} {/* Содержимое модального окна */}
      </Modal>
    </div>
  );
};

export default ModalButton;
