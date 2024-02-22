import "./Button.css";

import { ReactNode } from "react";

type ButtonProps = {
  className?: string;
  disabled: boolean;
  children: ReactNode;
  onClick?: () => void;
};

const Button = ({
  className,
  disabled,
  onClick = () => {},
  children,
}: ButtonProps) => {
  return (
    <button
      className={`button ${className}`}
      disabled={disabled}
      onClick={onClick}
      style={{ cursor: disabled ? "not-allowed" : "pointer" }}
    >
      {children}
    </button>
  );
};

export default Button;
