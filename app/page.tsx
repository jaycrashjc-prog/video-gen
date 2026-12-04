"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [models, setModels] = useState<string[]>([]);
  const [model, setModel] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/models")
      .then(r => r.json())
      .then(data => {
        const ids = (data.data || []).map((m: any) => m.id);
        setModels(ids);
        if (ids.length > 0) setModel(ids[0]);
      })
      .catch(() => setModels([]));
  }, []);

  async function generate() {
    if (!model) return;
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
      <select
        value={model}
        onChange={e => setModel(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 12 }}
      >
        {models.length === 0 && <option>Loading models...</option>}
        {models.map(id => (
          <option key={id} value={id}>{id}</option>
        ))}
      </select>
      <textarea
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
        placeholder="Describe the video you want..."
        style={{ width: "100%", height: 100, padding: 10, marginBottom: 12 }}
      />
      <button
        onClick={generate}
        disabled={loading || !model}
        style={{ padding: "10px 20px", background: "#000", color: "#fff", border: "none" }}
      >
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
