import networkx as nx

G = nx.read_edgelist(
    "data/raw/facebook_combined.txt",
    nodetype=int
)

print("Calculating Degree Centrality...")

degree = nx.degree_centrality(G)

print("\nTop 10 Degree Centrality")

for user, score in sorted(
    degree.items(),
    key=lambda x: x[1],
    reverse=True
)[:10]:
    print(f"User {user}: {score:.4f}")

print("\nCalculating Approximate Betweenness...")

betweenness = nx.betweenness_centrality(
    G,
    k=100,
    seed=42
)

print("\nTop 10 Betweenness Centrality")

for user, score in sorted(
    betweenness.items(),
    key=lambda x: x[1],
    reverse=True
)[:10]:
    print(f"User {user}: {score:.4f}")