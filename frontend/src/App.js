import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const analyzeText = async () => {
    const res = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    const data = await res.json();
    setResult(data.sentiment);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🧠 Sentiment Analyzer</h1>
      <textarea 
        rows="4" 
        cols="50" 
        value={text} 
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your text..."
      />
      <br />
      <button onClick={analyzeText}>Analyze</button>
      <h2>Result: {result}</h2>
    </div>
  );
}

export default App;
