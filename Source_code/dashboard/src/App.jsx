import { useEffect, useState } from "react";
import axios from "axios";
import GraphView from "./GraphView";
import "./App.css";
import InfluencerCard from "./InfluencerCard";
import InsightCard from "./InsightCard";
import CommunityDensityCard from "./CommunityDensityCard";

function App() {
  const [network, setNetwork] = useState(null);
  const [influencers, setInfluencers] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [userId, setUserId] = useState("107");
  const [inputValue, setInputValue] = useState("107");
  const [highlightCommunity, setHighlightCommunity] = useState(null);
  const [userCommunity, setUserCommunity] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [betweennessInfluencers, setBetweennessInfluencers] = useState([]);

  const fetchRecommendations = (id) => {
    const uid = id ?? userId;
    setLoading(true);
    setError(null);
    axios
      .get(`http://127.0.0.1:8000/recommendations/${uid}`)
      .then((res) => {
        setRecommendations(res.data.recommendations);

        setHighlightCommunity(
          res.data.community
        );

        setUserCommunity(
          res.data.community
        );
      })
      .catch(() => {
        setError("User not found. Try another ID.");
        setRecommendations([]);
        setHighlightCommunity(null);
        setUserCommunity(null);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/network").then((res) => setNetwork(res.data));
    axios.get("http://127.0.0.1:8000/influencers").then((res) => setInfluencers(res.data));
    axios.get("http://127.0.0.1:8000/influencers/betweenness").then((res) => setBetweennessInfluencers(res.data));
    fetchRecommendations("107");
  }, []);

  const handleSearch = () => {
    setUserId(inputValue);
    fetchRecommendations(inputValue);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h1>ConnectIQ</h1>
        <span className="navbar-sub">Social Graph Analytics</span>
      </nav>

      {/* Hero */}
      <header className="hero">
        <h2>AI-Powered Social Network Intelligence</h2>
        <p>Analyze communities, identify influencers, and generate explainable recommendations.</p>
      </header>

      {/* KPI Cards */}
      <section className="stats">
        <div className="card">
          <div className="card-icon">👥</div>
          <h3>Total Users</h3>
          <p>{network ? network.nodes.toLocaleString() : "..."}</p>
        </div>
        <div className="card">
          <div className="card-icon">🔗</div>
          <h3>Total Connections</h3>
          <p>{network ? network.edges.toLocaleString() : "..."}</p>
        </div>
        <div className="card accent-card">
          <div className="card-icon">⭐</div>
          <h3>Top Influencer</h3>
          <p>{influencers.length > 0 ? `User ${influencers[0][0]}` : "..."}</p>
        </div>
        <div className="card">
          <div className="card-icon">📊</div>
          <h3>Influencer Score</h3>
          <p>{influencers.length > 0 ? influencers[0][1].toFixed(4) : "..."}</p>
        </div>
      </section>

      <InsightCard />

      {/* Main Panel */}
      <section className="main-content">

        {/* Left: Search + Recommendations */}
        <div className="left-panel">
          {/* Search Box */}
          <div className="search-box">
            <label className="search-label">Explore User</label>
            <div className="search-row">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter User ID"
                className="search-input"
              />
              <button
                onClick={handleSearch}
                className="search-btn"
                disabled={loading}
              >
                {loading ? "..." : "Analyze"}
              </button>
            </div>
            {userCommunity !== null && (
              <div className="community-badge">
                🏘️ User {userId} is in Community {userCommunity}
                <button
                  className="clear-highlight"
                  onClick={() => setHighlightCommunity(null)}
                >
                  Show all
                </button>
              </div>
            )}
          </div>
          <InfluencerCard
            degreeInfluencers={influencers}
            betweennessInfluencers={betweennessInfluencers}
          />

           <CommunityDensityCard communityId={highlightCommunity} />


          {/* Recommendations */}
          <div className="recommendation-card">
            <h2>Recommended Connections</h2>

            {error && <p className="error-msg">{error}</p>}

            {!error && recommendations.slice(0, 5).map((rec) => (
              <div key={rec[0]} className="recommendation-item">
                <div className="rec-header">
                  <span className="rec-name">👤 User {rec[0]}</span>
                  <span className="rec-score">Score {rec[1].score}</span>
                </div>


                {rec[1].reason && rec[1].reason.length > 0 && (
                  <div className="rec-reason">
                    {rec[1].reason.join(" · ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Graph */}
        <div className="graph-card">
          <GraphView
            highlightCommunity={highlightCommunity}
            searchedUser={userId}
            recommendations={recommendations}
          />
        </div>
      </section>
    </div>
  );
}

export default App;
