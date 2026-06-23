import networkx as nx
import community as community_louvain

G = nx.read_edgelist(
    "data/raw/facebook_combined.txt",
    nodetype=int
)

partition = community_louvain.best_partition(G)

user_a = 0
user_b = 348

mutual = list(nx.common_neighbors(G, user_a, user_b))

print("User A:", user_a)
print("User B:", user_b)

print("\nMutual Friends:", len(mutual))

print(
    "Same Community:",
    partition[user_a] == partition[user_b]
)

print("\nSample Mutual Friends:")
print(mutual[:10])