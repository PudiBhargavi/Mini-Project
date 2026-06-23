import networkx as nx
import community as community_louvain

G = nx.read_edgelist(
    "data/raw/facebook_combined.txt",
    nodetype=int
)

partition = community_louvain.best_partition(G)

communities = {}

for node, comm_id in partition.items():
    communities.setdefault(comm_id, []).append(node)

print("Number of Communities:", len(communities))

sizes = sorted(
    [len(nodes) for nodes in communities.values()],
    reverse=True
)

print("\nTop 10 Community Sizes:")

for i, size in enumerate(sizes[:10], start=1):
    print(f"Community {i}: {size} members")