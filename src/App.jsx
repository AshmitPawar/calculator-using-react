import { useState } from "react";
import "./App.css";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { computeResult } from "./utils/calculator";

function App() {
  const [current, setCurrent] = useState("0");
  const [history, setHistory] = useState("");
  const [firstNum, setFirstNum] = useState("");
  const [operator, setOperator] = useState("");
  const [justCalculated, setJustCalculated] = useState(false);

  function handleClick(value) {
    if (!isNaN(value)) {
      if (justCalculated) {
        setCurrent(value);
        setJustCalculated(false);
        return;
      }

      if (current === "0") {
        setCurrent(value);
      } else {
        setCurrent(current + value);
      }
      return;
    }

    if (value === ".") {
      if (!current.includes(".")) {
        setCurrent(current + ".");
      }
      return;
    }

    if (value === "C") {
      setCurrent("0");
      setHistory("");
      setFirstNum("");
      setOperator("");
      setJustCalculated(false);
      return;
    }

    if (value === "DEL") {
      if (current.length === 1) {
        setCurrent("0");
      } else {
        setCurrent(current.slice(0, -1));
      }
      return;
    }

    if (["+", "-", "*", "/"].includes(value)) {
      setFirstNum(current);
      setOperator(value);
      setHistory(current + " " + value);
      setCurrent("0");
      setJustCalculated(false);
      return;
    }

    if (value === "=") {
      if (firstNum && operator) {
        const result = computeResult(
          firstNum,
          current,
          operator
        );

        setHistory(
          firstNum + " " + operator + " " + current + " ="
        );

        setCurrent(result);
        setFirstNum(result);
        setOperator("");
        setJustCalculated(true);
      }
    }
  }

  return (
    <div className="calculator">
      <h1>Calculator</h1>

      <Display
        history={history}
        value={current}
      />

      <Keypad handleClick={handleClick} />
    </div>
  );
}

export default App;