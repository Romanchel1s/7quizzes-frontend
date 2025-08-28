import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { RootState } from "src/app/store";
import Logout from "src/assets/logout_button.svg?react";
import RulesModal from "src/features/RulesModal/RulesModal";

import ModalButton from "../modalButton/ModalButton";

import "./Layout.css";

type LayoutProps = {
  children?: ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  const { t } = useTranslation();
  const userName = useSelector(
    (state: RootState) => state.userReducer
  ).userName;
  const onClick = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };
  return (
    <div className="layout__wrapper">
      <header className="layout__header">
        <Link to="/" className="layout__title">
          7 Quizzes
        </Link>
        <ModalButton
          className="layout__link"
          buttonText={t("Game rules")}
          modalContent={<RulesModal />}
        ></ModalButton>
        <button
          className="layout__logout"
          style={userName ? {} : { display: "none" }}
          onClick={onClick}
        >
          {userName}
        </button>
        <Logout
          className="layout__logout-icon"
          style={userName ? {} : { display: "none" }}
          onClick={onClick}
        />
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
