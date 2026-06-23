import { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";
import ForceGraph2D from "react-force-graph-2d";

const COMMUNITY_COLORS = [
  "#38bdf8", // cyan
  "#22c55e", // green
  "#f59e0b", // amber
  "#ef4444", // red
  "#a855f7", // purple
  "#ec4899", // pink
  "#14b8a6", // teal
  "#f97316", // orange
];

function GraphView({
  highlightCommunity = null,
  searchedUser = null,
  recommendations = [],
}) {
  const [graphData, setGraphData] = useState(null);
  const [communities, setCommunities] = useState({});
  const [communityList, setCommunityList] = useState([]);
  const [topInfluencers, setTopInfluencers] = useState([]);
  const [tooltip, setTooltip] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 1300, height: 750 });
  const graphRef = useRef();
  const containerRef = useRef();

  const recommendedIds = recommendations.map((r) => String(r[0]));

  useEffect(() => {
  const url = searchedUser
    ? `http://127.0.0.1:8000/graph?focus_user=${searchedUser}`
    : "http://127.0.0.1:8000/graph";

  axios.get(url).then((res) => {
    setGraphData(res.data);

    axios.get("http://127.0.0.1:8000/communities").then((res2) => {
      setCommunities(res2.data);
    });

    axios.get("http://127.0.0.1:8000/influencers").then((res3) => {
      setTopInfluencers(res3.data.map((item) => String(item[0])));
    });
  });
}, [searchedUser]);
  useEffect(() => {
    if (!graphData || !searchedUser || !graphRef.current) {
      return;
    }

    const node = graphData.nodes.find(
      (n) => String(n.id) === String(searchedUser)
    );

    if (!node) {
      return;
    }

    graphRef.current.centerAt(node.x, node.y, 1000);
    graphRef.current.zoom(4, 1000);
  }, [searchedUser, graphData]);

  // Measure container and keep canvas size in sync (fixes hover + layout bug)
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: 750,
        });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const getNodeSize = useCallback((node) => {
    const degree = node.degree ?? 1;
    return Math.max(3, Math.min(12, degree / 10));
  }, []);

  const handleNodeHover = useCallback((node) => {
    setHoveredNode(node || null);
    if (node) {
      const comm = node.community ?? 0;
      setTooltip({
        id: node.id,
        community: comm,
        degree: node.degree ?? "—",
        color: COMMUNITY_COLORS[comm % COMMUNITY_COLORS.length],
      });
    } else {
      setTooltip(null);
    }
  }, []);

  const drawNode = useCallback(
    (node, ctx, globalScale) => {
      const comm = node.community ?? 0;
      let color = COMMUNITY_COLORS[comm % COMMUNITY_COLORS.length];

      if (highlightCommunity !== null && comm !== highlightCommunity) {
        color = "rgba(100,100,120,0.2)";
      }

      const size = getNodeSize(node);
      const isSearched = String(node.id) === String(searchedUser);
      const isRecommended = recommendedIds.includes(String(node.id));

      // Glow for top influencers
      if (topInfluencers.includes(String(node.id))) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, size + 4, 0, 2 * Math.PI);
        ctx.fillStyle = color.replace(")", ", 0.25)").replace("rgb", "rgba");
        ctx.fill();
      }

      let finalSize = size;
      if (isSearched) finalSize += 8;

      if (isRecommended) {
        finalSize += 3;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size + 8, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(34,197,94,0.25)";
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, finalSize, 0, 2 * Math.PI);

      if (isSearched) {
        ctx.fillStyle = "#ffffff";
      } else if (isRecommended) {
        ctx.fillStyle = "#22c55e";
      } else {
        ctx.fillStyle =
          hoveredNode && node.id === hoveredNode.id ? "#ffffff" : color;
      }
      ctx.fill();

      if ((hoveredNode && node.id === hoveredNode.id) || isSearched) {
        const label = `User ${node.id}`;
        const fontSize = Math.max(10 / globalScale, 3);
        ctx.font = `bold ${fontSize}px Arial`;
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(label, node.x, node.y - finalSize - 5);
      }
    },
    [highlightCommunity, hoveredNode, getNodeSize, topInfluencers, searchedUser, recommendedIds]
  );

  if (!graphData) {
    return (
      <div className="graph-loading">
        <div className="spinner" />
        <p>Loading network graph...</p>
      </div>
    );
  }

  const uniqueComms = [...new Set(Object.values(communities))].sort(
    (a, b) => a - b
  );

  const communityMembers =
    highlightCommunity !== null
      ? graphData.nodes.filter((n) => n.community === highlightCommunity)
        .length
      : 0;

  const influencerCount =
    highlightCommunity !== null
      ? graphData.nodes.filter(
        (n) =>
          n.community === highlightCommunity &&
          topInfluencers.includes(String(n.id))
      ).length
      : 0;

  return (
    <div className="graph-wrapper" ref={containerRef}>
      <div className="graph-header">
        {highlightCommunity !== null && (
          <div className="community-stats-card">
            <div>🏘️ Community {highlightCommunity}</div>
            <div>👥 Members: {communityMembers}</div>
            <div>⭐ Influencers: {influencerCount}</div>
          </div>
        )}
        <div className="graph-stats">
          <div>👥 {graphData.nodes.length} Users</div>
          <div>🔗 {graphData.links.length} Connections</div>
          <div>🏘️ {uniqueComms.length} Communities</div>
        </div>
        <h2>Network Visualization</h2>
        <span className="graph-meta">
          {graphData.nodes.length} nodes · {graphData.links.length} edges ·{" "}
          {uniqueComms.length} communities
        </span>
      </div>

      {/* Legend */}
      <div className="graph-legend">
        {uniqueComms.map((comm) => (
          <div key={comm} className="legend-item">
            <span
              className="legend-dot"
              style={{
                background: COMMUNITY_COLORS[comm % COMMUNITY_COLORS.length],
                opacity:
                  highlightCommunity !== null && highlightCommunity !== comm
                    ? 0.3
                    : 1,
              }}
            />
            <span
              style={{
                opacity:
                  highlightCommunity !== null && highlightCommunity !== comm
                    ? 0.4
                    : 1,
              }}
            >
              Community {comm}
            </span>
          </div>
        ))}
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div className="graph-tooltip">
          <div className="tooltip-header" style={{ borderColor: tooltip.color }}>
            👤 User {tooltip.id}
          </div>
          <div className="tooltip-row">🏘️ Community {tooltip.community}</div>
          <div className="tooltip-row">🔗 {tooltip.degree} connections</div>
        </div>
      )}

      <div className="graph-controls">
        <button onClick={() => graphRef.current.zoom(graphRef.current.zoom() * 1.2)}>
          +
        </button>
        <button onClick={() => graphRef.current.zoom(graphRef.current.zoom() * 0.8)}>
          -
        </button>
      </div>

      <ForceGraph2D
        ref={graphRef}
        graphData={graphData}
        width={dimensions.width}
        height={dimensions.height}
        nodeCanvasObject={drawNode}
        nodeCanvasObjectMode={() => "replace"}
        nodeLabel={() => ""}
        linkColor={(link) => {
          const src = String(link.source?.id ?? link.source);
          const tgt = String(link.target?.id ?? link.target);
          const searched = String(searchedUser);

          const recommendationConnection =
            (src === searched && recommendedIds.includes(tgt)) ||
            (tgt === searched && recommendedIds.includes(src));

          if (recommendationConnection) return "#22c55e";

          if (highlightCommunity === null) return "rgba(255,255,255,0.08)";

          const srcComm = communities[link.source?.id ?? link.source];
          const tgtComm = communities[link.target?.id ?? link.target];

          if (srcComm === highlightCommunity && tgtComm === highlightCommunity) {
            return "rgba(255,255,255,0.3)";
          }
          return "rgba(255,255,255,0.03)";
        }}
        linkWidth={(link) => {
          const src = String(link.source?.id ?? link.source);
          const tgt = String(link.target?.id ?? link.target);
          const searched = String(searchedUser);

          const recommendationConnection =
            (src === searched && recommendedIds.includes(tgt)) ||
            (tgt === searched && recommendedIds.includes(src));

          return recommendationConnection ? 2.5 : 0.5;
        }}
        backgroundColor="transparent"
        cooldownTicks={50}
        onNodeHover={handleNodeHover}
        nodePointerAreaPaint={(node, color, ctx) => {
          const isSearched = String(node.id) === String(searchedUser);
          const isRecommended = recommendedIds.includes(String(node.id));

          let size = getNodeSize(node);
          if (isSearched) size += 3;
          if (isRecommended) size += 1;

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI);
          ctx.fill();
        }}
      />
    </div>
  );
}

export default GraphView;
