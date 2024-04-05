import PasswordInput from "../../features/passwordinput/PasswordInput";
import Button from "../../shared/ui/button/Button";

import "./SignInCard.css";

const SignInCard = () => {
  return (
    <div className="sign-in-card">
      <h1 className="sign-in-card--title">Sign in</h1>
      <label className="sign-in-card--label" htmlFor="email">
        Email
      </label>
      <input className="sign-in-card--input" type="email" />
      <PasswordInput className="sign-in-card--password"></PasswordInput>
      <Button className="sign-in-card--button" disabled={false}>
        Continue
      </Button>
      <p className="sign-in-card--describe">Don’t have an account yet?</p>
      <a className="sign-in-card--link" href="/#">
        Register instead
      </a>
    </div>
  );
};

export default SignInCard;
