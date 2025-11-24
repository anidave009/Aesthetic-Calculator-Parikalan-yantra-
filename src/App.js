import './App.css';
import React, { useState } from 'react';

const App = () => {
  let [expression, setExpression] = useState("");
  const [lhs,setLHS]=useState(null);
  const [rhs,setRHS]=useState(null);
  const [operator,setOperator]=useState(null);
  let [dotLHS, setDotLHS] = useState(false);
  let [dotRHS, setDotRHS] = useState(false);
  const specialChars=["+","-","/","*","%","."];
  
  const handleClick = (input) => {
    if (input === "AC") {
      setExpression("");
      setLHS(null);
      setRHS(null);
      setOperator(null);
      setDotLHS(false);
      setDotRHS(false);
    }

    else if(input==="X"){
      if(expression==="") return;
      if(expression[expression.length-1]==='.'){
        if(dotRHS){
          setDotRHS(false);
          const newExpression=expression.slice(0,-1);
          console.log("newExpression",newExpression);
          setExpression(newExpression);
          setRHS(newExpression.substring(lhs.length+1,newExpression.length));
          return;
        }
        else setDotLHS(false);
      }
      else if(specialChars.includes(expression[expression.length-1])){
        setOperator(null);
        setRHS(null);
        console.log("removed operator ",expression[expression.length-1]);
      }
      else if(operator!==null && lhs!==null){
        const newExpression=expression.slice(0,-1);
        console.log("newExpression",newExpression);
        setExpression(newExpression);
        setRHS(newExpression.substring(lhs.length+1,newExpression.length));
        return;
      }
      const newExpression=expression.slice(0,-1);
      console.log("newExpression",newExpression);
      setExpression(newExpression);
    }

    else if(input==="="){
      if(expression===""|| lhs==null || rhs==null ||operator==null) return ;
      if(dotLHS || dotRHS){
        setDotLHS(true);
        setDotRHS(false);
      }
      var result=0;
      switch(operator){
        case "+":result=parseFloat(lhs)+parseFloat(rhs);
        break;
        case "-":result=parseFloat(lhs)-parseFloat(rhs);
        break;
        case "*":result=parseFloat(lhs)*parseFloat(rhs);
        break;
        case "/":result=parseFloat(lhs)/parseFloat(rhs);
        break;
        case "%":result=parseFloat(lhs)%parseFloat(rhs);
        break;
        default: result = parseFloat(expression);
      }
      setRHS(null);
      setOperator(null);
      setExpression(result.toString());
    }

    else if (input==="+"||input==="-"||input==="/"||input==="*"||input==="%"||input==="."){//for special characters
      if((expression=="" )|| (rhs!==null&&input!==".") ){//dont allow operator at start or after rhs if it is not decimal
        console.log("return");
        return;
      }
      else if(input==="."){//if special operator=='.' checks when decimals are allowed
        if(lhs!==null && operator!==null){//check in rhs
          if(dotRHS) return ;//dont allow multiple dots in rhs
          setRHS(expression.substring(lhs.length + 1, expression.length) + input);//allow once in rhs
          setDotRHS(true);
        }
        else if(expression!=="" && operator===null){//in lhs
          if(dotLHS) return;
          setDotLHS(true);
        }
        setExpression(expression+input);
      }
      else{
         if(specialChars.includes(expression[expression.length-1])){//change the last special character
          if(input===".") return;
          expression=expression.slice(0,expression.length-1);
        }
        setOperator(input);
        console.log("set operator",input);
        setLHS(expression.substring(0,expression.length));
        console.log("New expression",expression+input);
        setExpression(expression+input);
      }
    }
    
    else {
      if(lhs !== null && operator !== null) {
        setRHS(expression.substring(lhs.length + 1, expression.length) + input);//set rhs
      }
      setExpression(expression + input); //set expression
    }
  }

  return (
    <div className='main-card'>
      <div className="calculator-card">
        <input 
          type="text" 
          className="calculator-screen"
          placeholder="0"
          value={expression}  // Fixed: use expression, not setExpression
        />
       
        <div className="calculator-input">
          <div className="input first-row">
            <button className='button' onClick={() => handleClick("AC")}>AC</button>
            <button className='button' onClick={()=>handleClick("X")}>X</button>
            <button className='button'>+ / -</button>
            <button className='button'onClick={()=>handleClick("/")}>/</button>
          </div>
          <div className="input second-row">
            <button className='button' onClick={() => handleClick("7")}>7</button>
            <button className='button'onClick={() => handleClick("8")}>8</button>
            <button className='button'onClick={() => handleClick("9")}>9</button>
            <button className='button'onClick={()=>handleClick("*")}>*</button>
          </div>
          <div className="input third-row">
            <button className='button'onClick={() => handleClick("4")}>4</button>
            <button className='button'onClick={() => handleClick("5")}>5</button>
            <button className='button'onClick={() => handleClick("6")}>6</button>
            <button className='button'onClick={()=>handleClick("+")}>+</button>
          </div>
          <div className="input fourth-row">
            <button className='button'onClick={() => handleClick("1")}>1</button>
            <button className='button'onClick={() => handleClick("2")}>2</button>
            <button className='button'onClick={() => handleClick("3")}>3</button>
            <button className='button'onClick={()=>handleClick("-")}>-</button>
          </div>
          <div className="input five-row">
            <button className='button' onClick={()=>handleClick("%")}>%</button>
            <button className='button'onClick={() => handleClick("0")}>0</button>
            <button className='button'onClick={()=>handleClick(".")}>.</button>
            <button className='button'onClick={()=>handleClick("=")}>=</button>
          </div>
        </div>
      </div>  
    </div>
  );
}

export default App;
// // Great question! Let me explain the concepts used in the useEffect hook and React lifecycle.
// 1. useEffect Hook
// useEffect is a React Hook that lets you perform side effects in functional components.
// What are side effects?

// Operations that interact with things outside of React's rendering cycle
// Examples: API calls, timers, event listeners, DOM manipulation, subscriptions