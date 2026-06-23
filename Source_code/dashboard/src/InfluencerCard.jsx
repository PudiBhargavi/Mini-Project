import { useState } from "react";

function InfluencerCard({ degreeInfluencers = [], betweennessInfluencers = [] }) {
  const [metric, setMetric] = useState("degree");

  const data = metric === "degree" ? degreeInfluencers : betweennessInfluencers;

  const RANK_BADGES = ["🥇", "🥈", "🥉"];

  return (
    <div className="influencer-card">
      <div className="influencer-card-header">
        <h2>⭐ Top Influencers</h2>
        <div className="metric-toggle">
          <button
            className={metric === "degree" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setMetric("degree")}
          >
            By Connections
          </button>
          <button
            className={metric === "betweenness" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setMetric("betweenness")}
          >
            By Bridge Score
          </button>
        </div>
      </div>

      <p className="influencer-subtitle">
        {metric === "degree"
          ? "Ranked by total direct connections"
          : "Ranked by how often they bridge other users"}
      </p>

      <div className="influencer-list">
        {data.length === 0 && (
          <p className="influencer-empty">Loading influencer data...</p>
        )}
        {data.slice(0, 5).map(([userId, score], i) => (
          <div key={userId} className="influencer-row">
            <span className="influencer-rank">
              {RANK_BADGES[i] || `#${i + 1}`}
            </span>
            <span className="influencer-id">User {userId}</span>
            <span className="influencer-score">{score.toFixed(4)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InfluencerCard;
