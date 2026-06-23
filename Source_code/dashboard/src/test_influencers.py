from src.services.influencer_service import (
    get_degree_influencers,
    get_betweenness_influencers
)

print("\nDegree Influencers:\n")

for user, score in get_degree_influencers():
    print(user, round(score, 4))

print("\nBetweenness Influencers:\n")

for user, score in get_betweenness_influencers():
    print(user, round(score, 4))