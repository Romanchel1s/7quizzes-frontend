import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { RootState } from "src/app/store";
import { clearError, setError } from "src/entities/errors/models/errorAction";
import { setAuthorized } from "src/entities/user/ models/userAction";

import PasswordInput from "../../features/passwordinput/PasswordInput";
import Button from "../../shared/ui/button/Button";

import "./SignInCard.css";

const SignInCard = () => {
  const useFormField = (initialValue: string = "") => {
    const [value, setValue] = useState(initialValue);
    const onChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      clear(dispatch);
      setValue(e.target.value);
    }, []);
    return { value, onChange };
  };

  const emailField = useFormField();
  const passwordField = useFormField();
  const dispatch = useDispatch();
  const authorized = setAuthorized();
  const navigate = useNavigate();

  const errorText = useSelector(
    (state: RootState) => state.errorReducer
  ).errorText;
  const errorSet = setError();
  const clear = clearError();
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authorized(dispatch, emailField.value, passwordField.value);
      navigate("/");
    } catch (error: unknown) {
      const unknownError = error as { message: string };
      const statusCode = parseInt(unknownError.message, 10);
      errorSet(dispatch, statusCode);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="sign-in-card">
      <h1 className="sign-in-card--title">{t("Sign in")}</h1>
      <div className="sign-in-card--wrapper">
        <label className="sign-in-card--label" htmlFor="email">
          Email
        </label>
        <input
          className={`sign-in-card--input ${errorText ? "error" : ""}`}
          type="email"
          {...emailField}
        />
      </div>
      <PasswordInput
        className="sign-in-card--password"
        formError={errorText}
        passwordField={passwordField}
      ></PasswordInput>
      {errorText ? <p className="sign-in-card--error">{errorText}</p> : null}
      <Button className="sign-in-card--button" type={"submit"} disabled={false}>
        {t("Continue")}
      </Button>
      <p className="sign-in-card--describe">
        {t("Don’t have an account yet?")}
      </p>
      <Link className="sign-in-card--link" to="/signup">
        {t("Register instead")}
      </Link>
    </form>
  );
};

export default SignInCard;
