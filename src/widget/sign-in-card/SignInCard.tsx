import { useCallback, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { setAuthorized } from "src/entities/user/ models/userAction";

import PasswordInput from "../../features/passwordinput/PasswordInput";
import Button from "../../shared/ui/button/Button";

import "./SignInCard.css";

const SignInCard = () => {
  const useFormField = (initialValue: string = "") => {
    const [value, setValue] = useState(initialValue);
    const onChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      setFormError("");
      setValue(e.target.value);
    }, []);
    return { value, onChange };
  };

  const emailField = useFormField();
  const passwordField = useFormField();
  const dispatch = useDispatch();
  const authorized = setAuthorized();
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  };

  const onClick = async () => {
    try {
      await authorized(dispatch, emailField.value, passwordField.value);
      navigate("/");
    } catch (error: unknown) {
      const unknownError = error as { message: string };
      const statusCode = parseInt(unknownError.message, 10);
      if (statusCode) {
        switch (statusCode) {
          case 400:
            setFormError("Incorrect data");
            break;
          case 404:
            setFormError("Invalid login or password");
            break;
          case 500:
            setFormError("Server is unavailable");
            break;
          default:
            setFormError("An error occurred");
            break;
        }
      } else {
        setFormError;
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="sign-in-card">
      <h1 className="sign-in-card--title">Sign in</h1>
      <div className="sign-in-card--wrapper">
        <label className="sign-in-card--label" htmlFor="email">
          Email
        </label>
        <input
          className={`sign-in-card--input ${formError ? "error" : ""}`}
          type="email"
          {...emailField}
        />
      </div>
      <PasswordInput
        className="sign-in-card--password"
        formError={formError}
        passwordField={passwordField}
      ></PasswordInput>
      {formError ? <p className="sign-in-card--error">{formError}</p> : null}
      <Button
        className="sign-in-card--button"
        type={"submit"}
        disabled={false}
        onClick={onClick}
      >
        Continue
      </Button>
      <p className="sign-in-card--describe">Don’t have an account yet?</p>
      <Link className="sign-in-card--link" to="/signup">
        Register instead
      </Link>
    </form>
  );
};

export default SignInCard;
