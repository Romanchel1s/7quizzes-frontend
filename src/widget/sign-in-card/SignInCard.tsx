import { useCallback, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { setAuthorized } from "src/entities/user/ models/userAction";

import PasswordInput from "../../features/passwordinput/PasswordInput";
import Button from "../../shared/ui/button/Button";

import "./SignInCard.css";

const useFormField = (initialValue: string = "") => {
  const [value, setValue] = useState(initialValue);
  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value),
    []
  );
  return { value, onChange };
};

const SignInCard = () => {
  const emailField = useFormField();
  const passwordField = useFormField();
  const dispatch = useDispatch();
  const authorized = setAuthorized();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  };

  const onClick = async () => {
    await authorized(dispatch, emailField.value, passwordField.value); // Передаем email и password, а не emailField.value и passwordField.value
    navigate("/");
  };
  return (
    <form onSubmit={handleSubmit} className="sign-in-card">
      <h1 className="sign-in-card--title">Sign in</h1>
      <label className="sign-in-card--label" htmlFor="email">
        Email
      </label>
      <input className="sign-in-card--input" type="email" {...emailField} />
      <PasswordInput
        className="sign-in-card--password"
        passwordField={passwordField}
      ></PasswordInput>
      <Button
        className="sign-in-card--button"
        type={"submit"}
        disabled={false}
        onClick={onClick}
      >
        Continue
      </Button>
      <p className="sign-in-card--describe">Don’t have an account yet?</p>
      <a className="sign-in-card--link" href="/#">
        Register instead
      </a>
    </form>
  );
};

export default SignInCard;
