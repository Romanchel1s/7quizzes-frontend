import { ReactNode } from "react";

import CloseCross from "src/assets/close-cross.svg?react";

import "./ModalWindow.css";

type ModalProps = {
  visible: boolean;
  children?: ReactNode;
  onClick?: () => void;
};

const Modal = ({ visible, onClick, children }: ModalProps) => {
  if (!visible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClick}>
          <CloseCross></CloseCross>
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
