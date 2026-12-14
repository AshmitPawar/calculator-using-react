import "./Button.css";

function Button({ label, onClick, extraClass }) {
  return (
    <button
      className={`btn ${extraClass}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}

export default Button;