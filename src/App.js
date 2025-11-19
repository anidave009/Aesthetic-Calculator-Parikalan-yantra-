import './App.css';
import React, { useState } from 'react';

const App = () => {
  const [value, setValue] = useState("");

  const handleClick = (curr) => {
    if (curr === "AC") {
      setValue("");
    } else {
      setValue(value + curr); // Append to existing value
    }
  }

  return (
    <div className='main-card'>
      <div className="calculator-card">
        <input 
          type="text" 
          className="calculator-screen"
          placeholder="0"
          value={value}  // Fixed: use value, not setValue
          readOnly  // Good practice for calculator display
        />
       
        <div className="calculator-input">
          <div className="input first-row">
            <button className='button' onClick={() => handleClick("AC")}>AC</button>
            <button className='button'>X</button>
            <button className='button'>+/-</button>
            <button className='button'>/</button>
          </div>
          <div className="input second-row">
            <button className='button' onClick={() => handleClick("7")}>7</button>
            <button className='button'onClick={() => handleClick("8")}>8</button>
            <button className='button'onClick={() => handleClick("9")}>9</button>
            <button className='button'>*</button>
          </div>
          <div className="input third-row">
            <button className='button'onClick={() => handleClick("4")}>4</button>
            <button className='button'onClick={() => handleClick("5")}>5</button>
            <button className='button'onClick={() => handleClick("6")}>6</button>
            <button className='button'>+</button>
          </div>
          <div className="input fourth-row">
            <button className='button'onClick={() => handleClick("1")}>1</button>
            <button className='button'onClick={() => handleClick("2")}>2</button>
            <button className='button'onClick={() => handleClick("3")}>3</button>
            <button className='button'>-</button>
          </div>
          <div className="input five-row">
            <button className='button'>%</button>
            <button className='button'onClick={() => handleClick("0")}>0</button>
            <button className='button'>.</button>
            <button className='button'>=</button>
          </div>
        </div>
      </div>  
    </div>
  );
}

export default App;