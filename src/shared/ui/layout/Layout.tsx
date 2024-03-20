import { ReactNode } from "react";
import { Link } from "react-router-dom";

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
        <Link to="/rules" className="layout__link">
          Game rules{" "}
        </Link>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
