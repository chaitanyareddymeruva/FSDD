
import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("");
    } else if (value === "=") {
      try {
        if (!/^[0-9+\-*/.() ]+$/.test(display)) {
          setDisplay("Error");
          return;
        }
        const result = Function('"use strict"; return (' + display + ')')();
        setDisplay(String(result));
      } catch {
        setDisplay("Error");
      }
    } else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    ["C", "(", ")", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "=",]
  ];

  return (
    <div className="page">
      <div className="calculator">
        <h1>React Calculator</h1>

        <input
          type="text"
          value={display}
          readOnly
          placeholder="0"
          className="display"
        />

        <div className="buttons">
          {buttons.flat().map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={
                btn === "C"
                  ? "clear"
                  : ["+", "-", "*", "/", "(", ")"].includes(btn)
                  ? "operator"
                  : btn === "="
                  ? "equal"
                  : "number"
              }
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

