import { useState, useCallback } from "react";
import Child from "./Child";

function App() {
  const [color, setColor] = useState("");

  // useCallback: memoises the handler so Child doesn't get a new
  // function reference on every parent re-render.
  const handleColorChange = useCallback((value) => {
    setColor(value);
  }, []); // no deps – setColor is stable

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🎨 Color Preview</h1>

      {/* Color box lives in Parent, changes based on Child's input */}
      <div
        style={{
          ...styles.box,
          background: color || "#313244",
          transition: "background 0.4s ease",
        }}
      >
        <span style={styles.boxText}>
          {color ? color : "waiting for color…"}
        </span>
      </div>

      {/* Child receives the memoised callback */}
      <Child onColorChange={handleColorChange} />
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#11111b",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 32,
    fontFamily: "'Courier New', monospace",
    padding: 24,
  },
  title: {
    color: "#cdd6f4",
    fontSize: 28,
    fontWeight: 700,
    margin: 0,
    letterSpacing: 2,
  },
  box: {
    width: 260,
    height: 140,
    borderRadius: 18,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid rgba(255,255,255,0.1)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
  },
  boxText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    textShadow: "0 1px 6px rgba(0,0,0,0.5)",
    letterSpacing: 1,
  },
};

export default App;
