import networkx as nx

G = nx.read_edgelist(
    "data/raw/facebook_combined.txt",
    nodetype=int
)

user_id = 0

recommendations = []

for u, v, score in nx.common_neighbor_centrality(G):
    if u == user_id:
        recommendations.append((v, score))
    elif v == user_id:
        recommendations.append((u, score))

recommendations = sorted(
    recommendations,
    key=lambda x: x[1],
    reverse=True
)

print(f"\nTop Recommendations For User {user_id}:\n")

for user, score in recommendations[:10]:
    print(f"User {user} | Score: {score:.4f}")