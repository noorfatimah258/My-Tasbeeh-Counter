import { useState } from "react";

function App() {
  // state for counter
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Big Number */}
      <h1
        style={{
          fontSize: "120px",
          margin: "20px",
        }}
      >
        {count}
      </h1>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Green Button */}
        <button
          onClick={() => setCount(count + 1)}
          style={{
            padding: "15px 30px",
            fontSize: "18px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Count ➕
        </button>

        {/* Red Button */}
        <button
          onClick={() => setCount(0)}
          style={{
            padding: "15px 30px",
            fontSize: "18px",
            backgroundColor: "red",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Reset 🔄
        </button>
      </div>
    </div>
  );
}

export default App;