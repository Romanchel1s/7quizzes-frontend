import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { RootState } from "src/app/store";
import { clearError, setError } from "src/entities/errors/models/errorAction";
import { signUp } from "src/entities/game/api/gameApi";

import PasswordInput from "../../features/passwordinput/PasswordInput";
import Button from "../../shared/ui/button/Button";

const SignUpCard = () => {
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
  const nameField = useFormField();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const errorSet = setError();
  const clear = clearError();
  const { t } = useTranslation();

  const errorText = useSelector(
    (state: RootState) => state.errorReducer
  ).errorText;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signUp(emailField.value, passwordField.value, nameField.value);
      navigate("/signin");
    } catch (error: unknown) {
      const unknownError = error as { message: string };
      const statusCode = parseInt(unknownError.message, 10);
      errorSet(dispatch, statusCode);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="sign-in-card">
      <h1 className="sign-in-card--title">{t("Registration")}</h1>
      <div className="sign-in-card--wrapper">
        <label className="sign-in-card--label" htmlFor="text">
          {t("name")}
        </label>
        <input
          className={`sign-in-card--input ${errorText ? "error" : ""}`}
          type="text"
          {...nameField}
        />
      </div>
      <div className="sign-in-card--wrapper">
        <label className="sign-in-card--label" htmlFor="email">
          {t("email")}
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
      <Button
        className="sign-in-card--button"
        type={"submit"}
        disabled={
          emailField.value === "" ||
          passwordField.value === "" ||
          nameField.value === ""
            ? true
            : false
        }
      >
        {t("continue")}
      </Button>
      <p className="sign-in-card--describe">{t("have_account")}</p>
      <Link className="sign-in-card--link" to="/signin">
        {t("sign_in")}
      </Link>
    </form>
  );
};

export default SignUpCard;
