export function computeResult(num1Str, num2Str, op) {
  const num1 = parseFloat(num1Str);
  const num2 = parseFloat(num2Str);

  if (op === "+") {
    return (num1 + num2).toString();
  }

  if (op === "-") {
    return (num1 - num2).toString();
  }

  if (op === "*") {
    return (num1 * num2).toString();
  }

  if (op === "/") {
    if (num2 === 0) {
      return "Cannot divide by 0";
    }
    return (num1 / num2).toString();
  }

  return num2Str;
}