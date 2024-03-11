import PropTypes from "prop-types";

import "./Button.css";

const ButtonJS = ({ className, disabled = false, onClick, children }) => {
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

ButtonJS.propTypes = {
  className: PropTypes.string.isRequired,
  disabled: PropTypes.bool.isRequired,
  onClick: PropTypes.func,
  children: PropTypes.node.isRequired,
};

export default ButtonJS;
