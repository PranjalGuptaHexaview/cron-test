"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCurrentCount = async () => {
    try {
      setError(null);
      const res = await fetch("/api/cron?readonly=true");
      const data = await res.json();
      if (res.ok) {
        setCount(data.count);
      } else {
        setError(data.error || "Failed to fetch count");
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch count");
    }
  };

  const triggerCron = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/cron");
      const data = await res.json();
      if (res.ok) {
        setCount(data.count);
      } else {
        setError(data.error || "Failed to trigger cron");
      }
    } catch (err: any) {
      setError(err.message || "Failed to trigger cron");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentCount();
  }, []);

  return (
    <main style={{ padding: "40px 20px", maxWidth: "480px", margin: "0 auto", textAlign: "center" }}>
      <h1>Cron Test POC</h1>
      
      <div style={{ margin: "24px 0", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>Current Count:</h2>
        <p style={{ fontSize: "3rem", fontWeight: "bold", margin: "10px 0" }}>
          {count !== null ? count : "..."}
        </p>
      </div>

      <button
        onClick={triggerCron}
        disabled={loading}
        style={{
          padding: "12px 24px",
          fontSize: "1rem",
          cursor: loading ? "not-allowed" : "pointer",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}
      >
        {loading ? "Triggering..." : "Trigger Cron Endpoint Manually"}
      </button>

      {error && (
        <p style={{ color: "red", marginTop: "16px" }}>
          <strong>Error:</strong> {error}
        </p>
      )}
    </main>
  );
}
