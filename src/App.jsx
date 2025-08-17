import React, { useState } from "react";
import "./index.css";

function App() {
  const [val, setVal] = useState("");

  function handleClick(v) {
    if (v === "=") {
      if (val === "") 
        return;
      setVal(eval(val));
    } 
    else if (v === "C") {
      setVal("");
    } 
    else {
      setVal(val + v);
    }
  }

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C"
  ];

  return (
    <div className="calculator">
      <input className="display" value={val} readOnly />
      <div className="buttons">
        {buttons.map((btn, i) => (
          <button key={i} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
