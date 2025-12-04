// növelhető, csökkenthető
// Készíts egy számlálót, ami minden másodpercben növekszik
// Használj useEffect-et az időzítő beállításához és takarításához

//Input figyelés:
// Készíts egy input mezőt
// useEffect-tel figyeld a változását és mentsd localStorage-ba
// Old meg az alaphelyzetbe állítást (mountkor olvasd ki a localStorage-ból)

 //API fetch hívás:
// Kérj le adatot egy nyilvános API-ból (pl. JSONPlaceholder)
// useEffect-ben végezd a fetch hívást
// Kezeld a loading, error és data állapotokat
// Ügyelj a cleanup-re (pl. fetch megszakítása)
import './App.css';
import { useState, useEffect, use } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [inputValue, setInputValue] = useState('');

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
  useEffect(() => { 
    const savedInput = localStorage.getItem('inputValue');
    if (savedInput) {
      setInputValue(savedInput);
    }
  }
  , []);
  useEffect(() => {
    localStorage.setItem('inputValue', inputValue);
  }, [inputValue]);
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    const signal = controller.signal
 
    setLoading(true)
    setError(null)
 
    fetch('https://jsonplaceholder.typicode.com/posts/1', { signal })
      .then((res) => {
        if (!res.ok) throw new Error('Hálózati hiba')
        return res.json()
      })
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message)
          setLoading(false)
        }
      })
 
    return () => controller.abort();
  }, []); 
  return (
    <>
      <h1>Számláló</h1>
     <div id='kezeloPanel'> 
      <p>{count}</p>
      <button className="start" onClick={handleStart}>Start</button>
        <button className="stop" onClick={handleStop}>Stop</button>
        <button className="clear" onClick={handleClear}>Clear</button>
      </div>
      
      <h1>Input</h1>
      <div id='imputPanel'>
        <input 
        type="text" 
        value={inputValue}
        onChange={(e)=> setInputValue(e.target.value)}
        />

      </div>

      <h1>API fetch figyelés</h1>
      <div id='apifetchPanel'>
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {data && (
          <div>
            <h2>{data.title}</h2>
            <p>{data.body}</p>
          </div>
        )}


      </div>
    </>
  )
}

export default App
