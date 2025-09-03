import { useState, useEffect } from "react";
 
function Timer() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
 
  // useEffect(() =>{ funcBody}, [dependency]);
  useEffect(() => {
    let intervalId;
 
    if(isRunning) {
         console.log("Statred the timer");
         intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    }
 
    return() => {
        if(isRunning) {
        console.log("Stopped the timer");
        clearInterval(intervalId);
    }
}
  }, [isRunning]);
 
  return(<div>
    <h2>Timer - {count} seconds</h2>
    <button onClick={() => setIsRunning(true)}> Start </button>
    <button onClick={() => setIsRunning(false)}> Stop </button>
    <button onClick={() => setCount(0)}> Reset </button>
  </div>)
}
 
export default Timer;