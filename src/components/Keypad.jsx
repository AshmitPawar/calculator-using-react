import "./Keypad.css";
import Button from "./Button";

function Keypad({ handleClick }) {
  const buttons = [
    "C", "DEL", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ];

  return (
    <div className="keypad">
      {buttons.map((btn) => (
        <Button
          key={btn}
          label={btn}
          onClick={handleClick}
          extraClass={
            btn === "="
              ? "equal"
              : btn === "C"
              ? "clear"
              : btn === "DEL"
              ? "delete"
              : ["+", "-", "*", "/"].includes(btn)
              ? "operator"
              : ""
          }
        />
      ))}
    </div>
  );
}

export default Keypad;