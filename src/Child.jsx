import { useMemo } from "react";

function Child({ onColorChange }) {
  // useMemo: compute label text based on… nothing expensive here,
  // but demonstrates memoising a derived value inside the child.
  const label = useMemo(() => {
    return "Type a color name (e.g. red, blue, tomato)";
  }, []); // runs once – deps never change

  return (
    <div style={styles.card}>
      <p style={styles.label}>{label}</p>
      <input
        style={styles.input}
        type="text"
        placeholder="Enter color…"
        onChange={(e) => onColorChange(e.target.value)}
      />
    </div>
  );
}

const styles = {
  card: {
    background: "#1e1e2e",
    border: "1px solid #313244",
    borderRadius: 14,
    padding: "24px 28px",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    width: "100%",
    maxWidth: 400,
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  },
  label: {
    margin: 0,
    color: "#cdd6f4",
    fontSize: 14,
    letterSpacing: 0.4,
    fontFamily: "'Courier New', monospace",
  },
  input: {
    padding: "10px 14px",
    borderRadius: 8,
    border: "1.5px solid #45475a",
    background: "#313244",
    color: "#cdd6f4",
    fontSize: 16,
    fontFamily: "'Courier New', monospace",
    outline: "none",
  },
};

export default Child;
