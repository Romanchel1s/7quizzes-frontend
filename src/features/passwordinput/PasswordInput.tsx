import { useState } from "react";

import CloseEye from "../../assets/close-eye.svg?react";
import OpenEye from "../../assets/open-eye.svg?react";

import "./PasswordInput.css";

type PasswordInputProps = {
  className: string;
};

const PasswordInput = ({ className }: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={className}>
      <label className="password-input__label" htmlFor="password">
        Password
      </label>
      <div className="password-input__wrapper">
        <input
          style={showPassword ? { fontSize: "18px" } : { fontSize: "30px" }}
          id="password"
          className="password-input"
          type={showPassword ? "text" : "password"}
        />
        <button
          className="password-input__button"
          onClick={togglePasswordVisibility}
        >
          {showPassword ? <OpenEye /> : <CloseEye />}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
