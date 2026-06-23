# ConnectIQ — Source Code

Setup and run instructions for the ConnectIQ backend and frontend.

---

## Prerequisites

- **Python 3.10+** (with `pip`)
- **Node.js 18+** (with `npm`)
- The SNAP Facebook dataset file: `facebook_combined.txt`
  Place it at: `data/raw/facebook_combined.txt`
  Download from: https://snap.stanford.edu/data/ego-Facebook.html

---

## Backend Setup (FastAPI)

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv

   # Windows
   venv\Scripts\activate

   # macOS/Linux
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the backend server:
   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at: **http://127.0.0.1:8000**

   You can verify it's running by visiting `http://127.0.0.1:8000/network` in your browser — it should return JSON with real node/edge counts.

---

## Frontend Setup (React)

1. Navigate to the frontend folder:
   ```bash
   cd dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open the app in your browser at the URL shown in the terminal (typically **http://localhost:5173**).

---

## Running Both Together

The backend must be running **before** the frontend, since the dashboard fetches live data from it on load.

1. Terminal 1 → start the backend (`uvicorn main:app --reload`)
2. Terminal 2 → start the frontend (`npm run dev`)
3. Open the frontend URL in your browser

---

## API Endpoints

| Endpoint | Description |
|---|---|
| `GET /network` | Total node/edge counts |
| `GET /communities` | Full community partition (user → community ID) |
| `GET /influencers` | Top influencers by degree centrality |
| `GET /influencers/betweenness` | Top influencers by betweenness centrality |
| `GET /recommendations/{user_id}` | Explainable friend recommendations for a given user |
| `GET /graph?focus_user={user_id}` | Sampled graph data for visualization, centered on a given user's community |
| `GET /community-density/{community_id}` | Real density statistics for a specific community |
| `GET /insights` | Auto-generated natural-language network summary |

---

## Project Structure

```
Source Code/
├── backend/
│   ├── main.py                  # FastAPI app & routes
│   └── requirements.txt
├── src/
│   └── services/
│       ├── graph_service.py         # Graph loading & sampling
│       ├── community_service.py     # Louvain community detection (cached)
│       ├── influencer_service.py     # Degree & betweenness centrality
│       ├── recommendation_service.py # Explainable recommendation logic
│       ├── network_service.py        # Network-wide stats
│       ├── density_service.py        # Community density calculation
│       └── insight_service.py        # Insight Engine
├── dashboard/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── GraphView.jsx
│   │   ├── InfluencerCard.jsx
│   │   ├── InsightCard.jsx
│   │   ├── CommunityDensityCard.jsx
│   │   └── App.css
│   └── package.json
└── data/
    └── raw/
        └── facebook_combined.txt
```

---

## Troubleshooting

- **Backend won't start / `ModuleNotFoundError`**: confirm your virtual environment is activated and `pip install -r requirements.txt` completed without errors.
- **Frontend shows no data / loading forever**: confirm the backend is running on port `8000` and check the browser console for failed requests.
- **CORS errors**: confirm the backend's CORS middleware allows `http://localhost:5173` (already configured in `main.py`).
