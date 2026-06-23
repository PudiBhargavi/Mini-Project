import networkx as nx

G = nx.read_edgelist(
    "data/raw/facebook_combined.txt",
    nodetype=int
)

print("Nodes:", G.number_of_nodes())
print("Edges:", G.number_of_edges())

degrees = dict(G.degree())

top_users = sorted(
    degrees.items(),
    key=lambda x: x[1],
    reverse=True
)[:10]

print("\nTop 10 Most Connected Users:")

for user, degree in top_users:
    print(f"User {user}: {degree} connections")