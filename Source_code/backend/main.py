from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI

from src.services.graph_service import get_graph_data
from src.services.network_service import get_network_stats
from src.services.community_service import get_communities
from src.services.influencer_service import get_degree_influencers
from src.services.recommendation_service import get_recommendations
from src.services.influencer_service import get_betweenness_influencers
from src.services.insight_service import get_insights
from src.services.density_service import get_community_density

app = FastAPI(title="ConnectIQ API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "project": "ConnectIQ",
        "status": "Running"
    }


@app.get("/network")
def network():
    return get_network_stats()


@app.get("/community-density/{community_id}")
def community_density(community_id: int):
    return get_community_density(community_id)


@app.get("/communities")
def communities():
    return get_communities()


@app.get("/insights")
def insights():
    return get_insights()


@app.get("/influencers")
def influencers():
    return get_degree_influencers()


@app.get("/recommendations/{user_id}")
def recommendations(user_id: int):
    return get_recommendations(user_id)

@app.get("/graph")
def graph(focus_user: int = None):
    return get_graph_data(focus_user)

@app.get("/influencers/betweenness")
def betweenness_influencers():
    return get_betweenness_influencers()

@app.get("/influencer-scores")
def influencer_scores():

    influencers = get_degree_influencers()

    return {
        str(user): score
        for user, score in influencers
    }