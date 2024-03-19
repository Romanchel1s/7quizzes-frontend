import { ReactNode } from "react";

import "./Button.css";

type ButtonProps = {
  className: string;
  disabled: boolean;
  children: ReactNode;
  onClick?: () => void;
};

const Button = ({
  className,
  disabled = false,
  onClick,
  children,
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
    >
      {children}
    </button>
  );
};

export default Button;
