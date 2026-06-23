from src.services.graph_service import get_graph
from src.services.network_service import get_network_stats
from src.services.influencer_service import (
    get_degree_influencers,
    get_betweenness_influencers,
)


def get_insights():
    """
    Generates real, computed natural-language insights from the
    actual graph data. No hardcoded text — every number and every
    sentence is derived live from the current graph state.
    """

    G = get_graph()

    # ── Reuse cached/shared computations, no duplicate work ──────────
    from src.services.community_service import get_communities
    partition = get_communities()

    stats = get_network_stats()
    degree_influencers = get_degree_influencers()
    betweenness_influencers = get_betweenness_influencers()

    # ── Derived metrics ────────────────────────────────────────────
    num_nodes = stats["nodes"]
    num_edges = stats["edges"]

    avg_degree = round((2 * num_edges) / num_nodes, 1)

    num_communities = len(set(partition.values()))

    # Largest community
    from collections import Counter
    community_sizes = Counter(partition.values())
    largest_comm_id, largest_comm_size = community_sizes.most_common(1)[0]

    # Smallest community (filter out size-1 noise if needed, but keep honest)
    smallest_comm_id, smallest_comm_size = community_sizes.most_common()[-1]

    # Top influencers (by each metric)
    top_degree_user, top_degree_score = degree_influencers[0]
    top_betweenness_user, top_betweenness_score = betweenness_influencers[0]

    # Network density: actual edges / all possible edges
    max_possible_edges = num_nodes * (num_nodes - 1) / 2
    density = round(num_edges / max_possible_edges, 5)

    # ── Build real sentences from real numbers ───────────────────────
    insights = []

    insights.append(
        f"This network contains {num_nodes:,} users connected by "
        f"{num_edges:,} relationships, with each user having an average "
        f"of {avg_degree} direct connections."
    )

    insights.append(
        f"The community detection algorithm identified {num_communities} "
        f"distinct communities. The largest, Community {largest_comm_id}, "
        f"contains {largest_comm_size} members, while the smallest, "
        f"Community {smallest_comm_id}, has only {smallest_comm_size} "
        f"member{'s' if smallest_comm_size != 1 else ''}."
    )

    insights.append(
        f"User {top_degree_user} is the most connected user in the "
        f"network, with a degree centrality score of "
        f"{top_degree_score:.4f} — meaning they have more direct "
        f"connections than anyone else."
    )

    if top_betweenness_user == top_degree_user:
        insights.append(
            f"User {top_degree_user} is also the most structurally "
            f"important user by betweenness centrality "
            f"({top_betweenness_score:.4f}), meaning they don't just have "
            f"the most friends — they also act as a key bridge between "
            f"different communities."
        )
    else:
        insights.append(
            f"However, User {top_betweenness_user} has the highest "
            f"betweenness centrality ({top_betweenness_score:.4f}), "
            f"making them the most important 'bridge' user — someone "
            f"who connects otherwise separate communities, even though "
            f"they aren't the most popular by direct connections alone."
        )

    insights.append(
        f"The overall network density is {density}, indicating that "
        f"only a small fraction of all possible user pairs are "
        f"actually connected — typical of real-world social networks "
        f"where most people only know a small circle directly."
    )

    return {
        "summary": insights,
        "stats": {
            "nodes": num_nodes,
            "edges": num_edges,
            "avg_degree": avg_degree,
            "num_communities": num_communities,
            "largest_community": {
                "id": largest_comm_id,
                "size": largest_comm_size,
            },
            "smallest_community": {
                "id": smallest_comm_id,
                "size": smallest_comm_size,
            },
            "top_degree_user": {
                "id": top_degree_user,
                "score": top_degree_score,
            },
            "top_betweenness_user": {
                "id": top_betweenness_user,
                "score": top_betweenness_score,
            },
            "density": density,
        },
    }
