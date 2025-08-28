import { ReactNode } from "react";

import "./Button.css";

type ButtonProps = {
  className: string;
  disabled: boolean;
  children: ReactNode;
  onClick?: () => void;
  type?: "submit" | "reset" | "button" | undefined;
};

const Button = ({
  className,
  disabled = false,
  onClick,
  children,
  type,
}: ButtonProps) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <button
      className={
        disabled ? `button--disabled ${className}` : `button ${className}`
      }
      disabled={disabled}
      onClick={handleClick}
      style={{ cursor: disabled ? "not-allowed" : "pointer" }}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;
