import { useState } from "react";

import CloseEye from "../../assets/close-eye.svg?react";
import OpenEye from "../../assets/open-eye.svg?react";

import "./PasswordInput.css";

type PasswordInputProps = {
  passwordField: {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  };
  className: string;
  formError: string;
};

const PasswordInput = ({
  className,
  passwordField,
  formError,
}: PasswordInputProps) => {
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
          className={`password-input ${formError ? "error" : ""}`}
          type={showPassword ? "text" : "password"}
          {...passwordField}
        />
        <button
          className="password-input__button"
          onClick={togglePasswordVisibility}
          type="button"
        >
          {showPassword ? <OpenEye /> : <CloseEye />}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
