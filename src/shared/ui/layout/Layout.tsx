import { ReactNode } from "react";
import { Link } from "react-router-dom";

import RulesModal from "src/features/RulesModal/RulesModal";

import ModalButton from "../modalButton/ModalButton";

import "./Layout.css";

type LayoutProps = {
  children?: ReactNode;
  onClick?: () => void;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout__wrapper">
      <header className="layout__header">
        <Link to="/" className="layout__title">
          7 Quizzes
        </Link>
        <ModalButton
          className="layout__link"
          buttonText="Game rules"
          modalContent={<RulesModal />}
        ></ModalButton>
        <Link to="/signin" className="layout__link">
          Sign in
        </Link>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
