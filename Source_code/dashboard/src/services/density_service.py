import networkx as nx
from src.services.graph_service import get_graph


def get_community_density(community_id):
    """
    Computes the REAL density of a specific community using the
    FULL graph (not the 300-node visualization sample).

    Density = actual edges within the community / all possible edges
    within the community.

    A density of 1.0 means every member is directly connected to
    every other member (a fully-connected clique).
    A density near 0 means the community is loosely connected.
    """

    G = get_graph()

    from src.services.community_service import get_communities
    partition = get_communities()

    # Get all real members of this community (from the FULL graph)
    members = [
        node for node, comm_id in partition.items()
        if comm_id == community_id
    ]

    n = len(members)

    if n < 2:
        return {
            "community_id": community_id,
            "members": n,
            "actual_edges": 0,
            "possible_edges": 0,
            "density": 0.0,
            "label": "N/A",
        }

    # Build the actual subgraph of just this community's real members
    subgraph = G.subgraph(members)
    actual_edges = subgraph.number_of_edges()

    possible_edges = n * (n - 1) / 2
    density = round(actual_edges / possible_edges, 4)

    # Label thresholds — based on the real computed density
    if density >= 0.3:
        label = "High"
    elif density >= 0.1:
        label = "Medium"
    else:
        label = "Low"

    return {
        "community_id": community_id,
        "members": n,
        "actual_edges": actual_edges,
        "possible_edges": int(possible_edges),
        "density": density,
        "label": label,
    }