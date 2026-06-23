import networkx as nx

G = nx.read_edgelist(
    "data/raw/facebook_combined.txt",
    nodetype=int
)

print("Nodes:", G.number_of_nodes())
print("Edges:", G.number_of_edges())

print("\nFirst 10 Nodes:")
print(list(G.nodes())[:10])

print("\nFirst 10 Edges:")
print(list(G.edges())[:10])