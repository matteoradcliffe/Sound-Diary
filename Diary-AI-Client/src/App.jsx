import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function App() {
  const [emotionData, setEmotionData] = useState([]);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [entries, setEntries] = useState([]);

  const emotionBackgrounds = {
    joy: "#fff9c4",        // pale yellow
    sadness: "#e3f2fd",    // soft blue
    anger: "#ffebee",      // light red
    love: "#f3e5f5",       // light purple
    fear: "#efebe9",       // gray/brown
    surprise: "#e8f5e9"    // soft green
  };

  const emotionColors = {
    joy: "#fbc02d",
    sadness: "#0288d1",
    anger: "#e53935",
    love: "#8e24aa",
    fear: "#6d4c41",
    surprise: "#43a047"
  };

  const emotionEmojis = {
    joy: "😄",
    sadness: "😢",
    anger: "😠",
    love: "❤️",
    fear: "😨",
    surprise: "😲"
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  }

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Full API Response:", data);
      setResult(data);

      setEntries(prev => [...prev, data]);

      if (Array.isArray(data.emotions) && Array.isArray(data.emotions[0])) {
        setEmotionData(data.emotions[0]);
      }

      console.log("Chart Data: ", data.emotions[0]);

    } catch (err) {
      console.error("Upload failed", err);
    }

    setLoading(false);

  };

  const emotionColor = result ? (emotionColors[result.top_emotion.label] || "#000") : "#000";
  const resultBackground= result ? (emotionBackgrounds[result.top_emotion.label] || "#f9f9f9") : "#f9f9f9";
  const emotionEmoji = result ? (emotionEmojis[result.top_emotion.label] || "❓") : "";
  return (
    <div style={{
      backgroundColor: "#eaeaea", // page background
      minHeight: "100vh",         // fills the full screen
      padding: "2rem 1rem",       // breathing space
      display: "flex",
      justifyContent: "center",
      alignItems: "start",
      boxSizing: "border-box",
      overflowY: "auto"
    }}>
      <div style={{
        fontFamily: "sans-serif",
        maxWidth: "700px",
        width: "100%",
        padding: "2rem",
        backgroundColor: "#FFFFFF",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        boxSizing: "border-box"
      }}>
      
  
      {entries.length > 1 && (
        <div style={{ marginTop: "2rem" }}>
          <h3 style={{ color: "#444" }}>📓 Previous Diary Entries</h3>
          {entries.slice(0, -1).reverse().map((entry, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#f4f4f4",
                color: "#000",
                padding: "1rem",
                borderRadius: "8px",
                marginBottom: "1rem",
                borderLeft: `6px solid ${emotionColors[entry.top_emotion.label] || "#999"}`
              }}
            >
              <p style={{ marginBottom: "0.5rem" }}>
                <strong>{emotionEmojis[entry.top_emotion.label] || "❓"} {entry.top_emotion.label}</strong>
                {" "}({entry.top_emotion.score.toFixed(2)})
              </p>
              <p style={{ color: "#333" }}>
                {entry.text.split(" ").slice(0, 20).join(" ")}...
              </p>
            </div>
          ))}
        </div>
      )}
      <h1 style={{ textAlign: "center", color: "black" }}> Diary Emotion Analyzer</h1>

      <div style={{ textAlign: "center"}}>
        <input
          type="file"
          accept=".wav"
          onChange={handleFileChange}
          style={{ color: "black", margin: "1rem auto"}}
        />
      </div>

      <button
        onClick={handleUpload}
        style={{
          display: "block",
          margin: "0 auto",
          padding: "0.5rem 1rem",
          fontSize: "16px",
          backgroundColor: "#000000",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Analyze
      </button>

      {loading && (
        <p style={{ textAlign: "center", color: "#999", marginTop: "1rem" }}>
          🔄 Analyzing your diary entry...
        </p>
      )}

      {result && (
        <div style={{
          marginTop: "2rem",
          padding: "1rem",
          borderRadius: "8px",
          backgroundColor: resultBackground,
          boxShadow: "0 0 8px rgba(0,0,0,0.1)",
          transition: "all 0.3s ease"
        }}>
          <h2 style={{ color: "black" }}>Transcript:</h2>
          <p style={{ color: "black" }}>{result.text}</p>

          <h2 style={{ color: "black" }}>Detected Emotion:</h2>
          <p style={{ color: emotionColor, fontSize: "1.25rem" }}>
            <span style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}>{emotionEmoji}</span>
            <strong>{result.top_emotion.label}</strong>
            {" "} (confidence: {result.top_emotion.score.toFixed(2)})
          </p>

          {emotionData.length > 0 && (
            <div style={{ marginTop: "2rem" }}>
              <h3 style={{ textAlign: "center", color: "#555" }}>📊 Emotion Confidence Scores</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={emotionData}>
                  <XAxis dataKey="label" stroke="#333" />
                  <YAxis domain={[0, 1]} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  </div>
);
}
export default App;