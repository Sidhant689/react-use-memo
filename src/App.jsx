import { useState, useMemo } from 'react'
import './App.css'

function App() {
  const [number, setNumber] = useState(0);
  const [other, setOther] = useState(false);

  // Expensive calculation function
  const slowSquare = (n) => {
    console.log("Calculating square... 🐢");
    for (let i = 0; i < 2000000000; i++) {} // simulate heavy work
    return n * n;
  };

  // Without useMemo, slowSquare runs every render (laggy ⚠️)
  // With useMemo, it only recalculates when number changes
  const squared = useMemo(() => {
    slowSquare(number), [number]
  });

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>⚡ useMemo Example</h1>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <h2>Squared Value: {squared}</h2>

      <button onClick={() => setOther(!other)}>
        Re-render Parent (toggle: {other.toString()})
      </button>
    </div>
  );
}

export default App
