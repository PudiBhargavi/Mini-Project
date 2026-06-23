# ConnectIQ

### Intelligent Social Graph Analytics Platform

ConnectIQ transforms a real social network into an interactive analytics platform that discovers hidden communities, identifies influential users, and generates explainable friend recommendations — all computed live from real graph data, not simulated.

Built on the **SNAP Facebook Social Circles dataset** — 4,039 real users and 88,234 real connections.

---

## Overview

Most social platforms hide the structure of their networks from users — friend suggestions arrive with no explanation, and "influence" is usually just a follower count. ConnectIQ makes that structure visible and explainable:

- **Discovers communities** using unsupervised machine learning (Louvain clustering) — no labeled data required.
- **Ranks influencers** using two independent graph-theory metrics — degree centrality and betweenness centrality — and compares them.
- **Recommends connections** with a clear, human-readable reason for every suggestion (mutual friends, shared community, influencer status).
- **Auto-generates insights** — natural-language summaries computed live from real graph statistics.
- **Visualizes everything** through an interactive, force-directed network graph with hover details, zoom, and community highlighting.

---

## Features

| Feature | Description |
|---|---|
| **Community Intelligence Map** | Interactive graph visualization with color-coded communities, hover tooltips, zoom controls, and search-driven highlighting |
| **Influence Analysis Dashboard** | Top-influencer leaderboard with a toggle between degree centrality (popularity) and betweenness centrality (structural bridging) |
| **Smart Recommendation Engine** | Ranked, explainable friend recommendations — every suggestion states its reasoning |
| **Community Analytics** | Real density computation per community (actual edges vs. possible edges), with a Low/Medium/High classification |
| **Insight Engine** | Auto-generated network-wide summary sentences derived from live graph statistics |
| **Command Center** | At-a-glance KPIs — total users, total connections, top influencer, and influencer score |

---

## Tech Stack

**Backend:** FastAPI · NetworkX · python-louvain (Louvain community detection)

**Frontend:** React · react-force-graph-2d · Axios

**Dataset:** [SNAP Facebook Social Circles](https://snap.stanford.edu/data/ego-Facebook.html)

---

## Project Structure

```
Mini Project/
├── Source Code/          # Backend + frontend application code
├── Documentation/        # Full project report
├── Presentation/         # Project PPT
├── Screenshots/          # Dashboard preview images
└── README.md             # This file
```

See [`Source Code/README.md`](./Source%20Code/README.md) for setup and run instructions.

---

## Screenshots

See the [`Screenshots/`](./Screenshots) folder for previews of the dashboard, network graph, recommendations panel, influencer leaderboard, and insight engine.

---

## Team

| Name | Role |
|---|---|
| _Add name_ | _Add role_ |

---

## Academic Context

This is a B.Tech Mini Project, built to demonstrate applied graph machine learning and explainable AI concepts on a real-world social network dataset.
