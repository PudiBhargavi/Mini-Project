import { useEffect, useState } from "react";
import axios from "axios";

function InsightCard() {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/insights")
      .then((res) => setInsights(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="insight-card">
      <h2>🧠 Insight Engine</h2>
      <p className="insight-subtitle">
        Auto-generated analysis from live graph data
      </p>

      {loading && <p className="insight-loading">Analyzing network...</p>}

      {!loading && insights && (
        <div className="insight-list">
          {insights.summary.map((line, i) => (
            <div key={i} className="insight-item">
              <span className="insight-bullet">▸</span>
              <span className="insight-text">{line}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default InsightCard;
