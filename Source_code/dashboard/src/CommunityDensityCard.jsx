import { useEffect, useState } from "react";
import axios from "axios";

function CommunityDensityCard({ communityId }) {
  const [density, setDensity] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (communityId === null || communityId === undefined) {
      setDensity(null);
      return;
    }

    setLoading(true);
    axios
      .get(`http://127.0.0.1:8000/community-density/${communityId}`)
      .then((res) => setDensity(res.data))
      .catch(() => setDensity(null))
      .finally(() => setLoading(false));
  }, [communityId]);

  if (communityId === null || communityId === undefined) {
    return null; // nothing to show if no community is highlighted
  }

  const LABEL_COLORS = {
    High: "#22c55e",
    Medium: "#f59e0b",
    Low: "#ef4444",
  };

  return (
    <div className="density-card">
      <h2>🕸️ Community Analytics</h2>

      {loading && <p className="density-loading">Calculating density...</p>}

      {!loading && density && (
        <>
          <div className="density-header">
            <span className="density-comm-id">
              Community {density.community_id}
            </span>
            <span
              className="density-badge"
              style={{
                color: LABEL_COLORS[density.label],
                borderColor: LABEL_COLORS[density.label],
              }}
            >
              {density.label} Density
            </span>
          </div>

          <div className="density-stats-grid">
            <div className="density-stat">
              <span className="density-stat-label">Real Members</span>
              <span className="density-stat-value">{density.members}</span>
            </div>
            <div className="density-stat">
              <span className="density-stat-label">Actual Edges</span>
              <span className="density-stat-value">{density.actual_edges}</span>
            </div>
            <div className="density-stat">
              <span className="density-stat-label">Density Score</span>
              <span className="density-stat-value">{density.density}</span>
            </div>
          </div>

          <p className="density-explain">
            {density.actual_edges} out of {density.possible_edges} possible
            connections exist within this community — meaning members are{" "}
            {density.label === "High"
              ? "very tightly knit, almost everyone knows everyone."
              : density.label === "Medium"
              ? "moderately connected to each other."
              : "loosely connected, like a typical real-world friend group."}
          </p>
        </>
      )}
    </div>
  );
}

export default CommunityDensityCard;
