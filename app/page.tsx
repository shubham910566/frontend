"use client";

import { useState } from "react";

export default function Home() {
  const [image, setImage] = useState<string | null>(null);

  const handleGenerateChart = async () => {
    const data = [
      { name: "A", sales: 100 },
      { name: "B", sales: 200 },
      { name: "C", sales: 150 },
    ];

    const res = await fetch("http://localhost:4000/plot", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    setImage(result.image);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Data Analyst 🚀</h1>

      <button onClick={handleGenerateChart}>
        Generate Chart
      </button>

      {image && (
        <div style={{ marginTop: "20px" }}>
          <h3>Chart:</h3>
          <img
            src={`data:image/png;base64,${image}`}
            alt="chart"
            style={{ width: "400px" }}
          />
        </div>
      )}
    </div>
  );
}