import './App.css';
import { useState, useEffect, use } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setCount((prevCount) => prevCount + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleClear = () => {
    setIsRunning(false);
    setCount(0);
  };
  
  return (
    <>
      <h1>Számláló</h1>
     <div id='kezeloPanel'> 
      <p>{count}</p>
      <button className="start" onClick={handleStart}>Start</button>
        <button className="stop" onClick={handleStop}>Stop</button>
        <button className="clear" onClick={handleClear}>Clear</button>
      </div>
    </>
  )
}

export default App
