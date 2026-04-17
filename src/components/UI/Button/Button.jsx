import "./Button.scss";

const Button = ({ children, variant = "primary", theme = "dark", onClick }) => {
  const buttonClass = `ui-button variant-${variant} theme-${theme}`;

  return (
    <button className={buttonClass} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
