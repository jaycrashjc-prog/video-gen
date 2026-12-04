"use client";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("video-seedance-25");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, prompt }),
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setResult({ error: "Request failed" });
    }
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20, fontFamily: "system-ui" }}>
      <h1>Video Generator</h1>
      <select value={model} onChange={e => setModel(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 12 }}>
        <option value="video-seedance-25">Seedance 2.5</option>
        <option value="video-seedance-fast">Seedance Fast</option>
        <option value="video-veo31">Veo 3.1</option>
        <option value="video-wan3">Wan 3</option>
      </select>
      <textarea
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
        placeholder="Describe the video you want..."
        style={{ width: "100%", height: 100, padding: 10, marginBottom: 12 }}
      />
      <button onClick={generate} disabled={loading} style={{ padding: "10px 20px", background: "#000", color: "#fff", border: "none" }}>
        {loading ? "Generating..." : "Generate"}
      </button>
      {result && (
        <pre style={{ marginTop: 20, background: "#f5f5f5", padding: 12, overflow: "auto" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
