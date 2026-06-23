import networkx as nx
from src.services.graph_service import get_graph
from src.services.community_service import get_communities
from src.services.influencer_service import (
    get_degree_influencers
)

from src.services.influencer_service import (
    get_degree_influencers
)

def get_recommendations(user_id):

    G = get_graph()
    partition = get_communities()
    top_influencers = {
        user
        for user, score
        in get_degree_influencers()
    }

    scores = {}

    for candidate in G.nodes():

        if candidate == user_id:
            continue

        if G.has_edge(user_id, candidate):
            continue

        mutual_friends = len(
            list(
                nx.common_neighbors(
                    G,
                    user_id,
                    candidate
                )
            )
        )

        same_community = (
            partition[user_id]
            ==
            partition[candidate]
        )
        
        is_influencer = (
            candidate in top_influencers
        )

        score = (2 * mutual_friends)

        if same_community:
            score += 3
            
        if is_influencer:
            score += 10

        if score > 0:

            reason = []

            if mutual_friends > 0:
                reason.append(
                  f"{mutual_friends} mutual friends"
            )

            if same_community:
                reason.append(
                  "same community"
            )
                
            if is_influencer:
                reason.append(
                  "Influencer"
            )

            scores[candidate] = {
                "score": score,
                "mutual_friends": mutual_friends,
                "same_community": same_community,
                "is_influencer": is_influencer,
                "reason": reason
            }
    top_recommendations = sorted(
        scores.items(),
        key=lambda x: x[1]["score"],
        reverse=True
    )[:10]

    return {
    "community": partition[user_id],
    "recommendations": top_recommendations
    }