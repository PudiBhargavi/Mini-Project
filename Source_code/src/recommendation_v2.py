import networkx as nx
import community as community_louvain

G = nx.read_edgelist(
    "data/raw/facebook_combined.txt",
    nodetype=int
)

partition = community_louvain.best_partition(G)

target_user = 0

scores = {}

for candidate in G.nodes():

    if candidate == target_user:
        continue

    if G.has_edge(target_user, candidate):
        continue

    mutual_friends = len(
        list(
            nx.common_neighbors(
                G,
                target_user,
                candidate
            )
        )
    )

    same_community = (
        partition[target_user]
        ==
        partition[candidate]
    )

    score = mutual_friends

    if same_community:
        score += 5

    if score > 0:
        scores[candidate] = {
            "score": score,
            "mutual_friends": mutual_friends,
            "same_community": same_community
        }

top_recommendations = sorted(
    scores.items(),
    key=lambda x: x[1]["score"],
    reverse=True
)[:10]

print(f"\nTop Recommendations for User {target_user}\n")

for user, info in top_recommendations:

    print(
        f"User {user}"
        f" | Score={info['score']}"
        f" | Mutual Friends={info['mutual_friends']}"
        f" | Same Community={info['same_community']}"
    )