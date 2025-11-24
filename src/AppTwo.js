import React, { useState } from "react";
import "./App.css";

const operators = ["+", "-", "*", "/", "%"];

export default function Apptwo() {
  const [expression, setExpression] = useState("");
  const [prevValue, setPrevValue] = useState(null);
  const [prevOperator, setPrevOperator] = useState(null);

  // ----------------------------------------------
  // Evaluate expressions safely
  // ----------------------------------------------
  const calculate = (a, operator, b) => {
    a = parseFloat(a);
    b = parseFloat(b);

    if (operator === "+") return a + b;
    if (operator === "-") return a - b;
    if (operator === "*") return a * b;
    if (operator === "/") return b === 0 ? "∞" : a / b;
    if (operator === "%") return (a * b) / 100; // TRUE percent

    return a;
  };

  // ----------------------------------------------
  // Handle all key presses
  // ----------------------------------------------
  const handleClick = (input) => {
    const last = expression.slice(-1);

    // --------------------------------------------
    // AC
    // --------------------------------------------
    if (input === "AC") {
      setExpression("");
      setPrevValue(null);
      setPrevOperator(null);
      return;
    }

    // --------------------------------------------
    // DELETE (X)
    // --------------------------------------------
    if (input === "X") {
      setExpression(expression.slice(0, -1));
      return;
    }

    // --------------------------------------------
    // SIGN TOGGLE (+/-)
    // --------------------------------------------
    if (input === "+/-") {
      if (!expression) return;

      // If single number
      if (!operators.some((op) => expression.includes(op))) {
        setExpression(
          expression.startsWith("-")
            ? expression.slice(1)
            : "-" + expression
        );
        return;
      }

      // Toggle sign on RHS
      const match = expression.match(/(.+?)([+\-*/%])(.*)/);
      if (!match) return;

      let [_, lhs, op, rhs] = match;

      if (rhs.startsWith("-")) rhs = rhs.slice(1);
      else rhs = "-" + rhs;

      setExpression(lhs + op + rhs);
      return;
    }

    // --------------------------------------------
    // "=" — compute result
    // --------------------------------------------
    if (input === "=") {
      if (!expression) return;

      // Case:  repeated equals (5 + 3 = =)
      if (!operators.includes(last) && prevOperator && prevValue !== null) {
        const result = calculate(expression, prevOperator, prevValue);
        setExpression(result.toString());
        return;
      }

      // Normal: like "5+3"
      const match = expression.match(/(.+?)([+\-*/%])(.*)/);
      if (!match) return;

      const [_, lhs, op, rhs] = match;

      if (rhs === "") return;

      const result = calculate(lhs, op, rhs);

      // Save for repeated "="
      setPrevValue(rhs);
      setPrevOperator(op);

      setExpression(result.toString());
      return;
    }

    // --------------------------------------------
    // Prevent multiple operators / allow replace
    // --------------------------------------------
    if (operators.includes(input)) {
      if (!expression) return;
      if (operators.includes(last)) {
        // Replace operator
        setExpression(expression.slice(0, -1) + input);
        return;
      }
      setExpression(expression + input);
      return;
    }

    // --------------------------------------------
    // Decimal handling
    // --------------------------------------------
    if (input === ".") {
      // Add leading zero: ". → 0."
      if (!expression || operators.includes(last)) {
        setExpression(expression + "0.");
        return;
      }

      // Prevent multiple dots in the same number
      const parts = expression.split(/[-+*/%]/);
      const current = parts[parts.length - 1];
      if (current.includes(".")) return;

      setExpression(expression + ".");
      return;
    }

    // --------------------------------------------
    // Numbers
    // --------------------------------------------
    if (!isNaN(input)) {
      // Prevent leading zeros like "00"
      if (expression === "0") {
        setExpression(input);
        return;
      }

      setExpression(expression + input);
    }
  };

  // UI --------------------------------------------------
  return (
    <div className="main-card">
      <div className="calculator-card">
        <input type="text" className="calculator-screen" value={expression} placeholder="0" readOnly />

        <div className="calculator-input">
          <div className="input first-row">
            <button onClick={() => handleClick("AC")}>AC</button>
            <button onClick={() => handleClick("X")}>X</button>
            <button onClick={() => handleClick("+/-")}>+/-</button>
            <button onClick={() => handleClick("/")}>/</button>
          </div>

          <div className="input second-row">
            <button onClick={() => handleClick("7")}>7</button>
            <button onClick={() => handleClick("8")}>8</button>
            <button onClick={() => handleClick("9")}>9</button>
            <button onClick={() => handleClick("*")}>*</button>
          </div>

          <div className="input third-row">
            <button onClick={() => handleClick("4")}>4</button>
            <button onClick={() => handleClick("5")}>5</button>
            <button onClick={() => handleClick("6")}>6</button>
            <button onClick={() => handleClick("+")}>+</button>
          </div>

          <div className="input fourth-row">
            <button onClick={() => handleClick("1")}>1</button>
            <button onClick={() => handleClick("2")}>2</button>
            <button onClick={() => handleClick("3")}>3</button>
            <button onClick={() => handleClick("-")}>-</button>
          </div>

          <div className="input five-row">
            <button onClick={() => handleClick("%")}>%</button>
            <button onClick={() => handleClick("0")}>0</button>
            <button onClick={() => handleClick(".")}>.</button>
            <button onClick={() => handleClick("=")}>=</button>
          </div>
        </div>
      </div>
    </div>
  );
}
