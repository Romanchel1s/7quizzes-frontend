import { ReactNode } from "react";
import "./Layout.css";

type LayoutProps = {
  children?: ReactNode;
  onClick?: () => void;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <div>
      <header>
        <h1 className="layout__title">7 Quizzes</h1>
        <a href="#">Game rules </a>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;