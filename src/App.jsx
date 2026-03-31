import React from "react";
import "./App.css";

function App() {
  // Create an array from 1 to 15 for the dots
  const dots = Array.from({ length: 15 }, (_, i) => i + 1);

  return (
    <section>
      <div className="dots">
        {dots.map((i) => (
          <span key={i} style={{ "--i": i }}></span>
        ))}
      </div>
    </section>
  );
}

export default App;