import "./Layout.css";

import { ReactNode } from "react";

type LayoutProps = {
  children?: ReactNode;
  onClick?: () => void;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout__wrapper">
      <header className="layout__header">
        <h1 className="layout__title">7 Quizzes</h1>
        <a className="layout__link" href="#top">
          Game rules{" "}
        </a>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
