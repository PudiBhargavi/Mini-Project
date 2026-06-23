import networkx as nx
import community as community_louvain  # pip install python-louvain
import numpy as np
import math

_graph = None

def get_graph():
    global _graph
    if _graph is None:
        _graph = nx.read_edgelist(
            "data/raw/facebook_combined.txt",
            nodetype=int
        )
    return _graph


def get_graph_data(focus_user=None):
    G = get_graph()

    # ── 1. Detect communities on full graph ──────────────────────────
    from src.services.community_service import get_communities
    partition = get_communities()

    # ── 2. Build subgraph: top 5 communities by size, 60 nodes each ──
    from collections import defaultdict
    comm_nodes = defaultdict(list)
    for node, comm_id in partition.items():
        comm_nodes[comm_id].append(node)

    # Pick top 5 largest communities
    top_communities = sorted(comm_nodes.keys(),
                             key=lambda c: len(comm_nodes[c]),
                             reverse=True)[:5]
    if focus_user is not None and focus_user in partition:
        focus_comm = partition[focus_user]
        if focus_comm not in top_communities:
            top_communities.append(focus_comm)

    sample_set = set()
    for comm_id in top_communities:
        # Take 60 nodes per community (prefer high-degree nodes)
        members = sorted(comm_nodes[comm_id],
                         key=lambda n: G.degree(n),
                         reverse=True)[:60]
        sample_set.update(members)

    # ── 3. Assign positions: each community gets its own center ───────
    num_communities = len(top_communities)
    radius = 700  # distance between community centers

    community_centers = {}
    for i, comm_id in enumerate(top_communities):
        angle = (2 * math.pi * i) / num_communities
        community_centers[comm_id] = (
            radius * math.cos(angle),
            radius * math.sin(angle)
        )

    # ── 4. Build nodes with pre-computed positions ────────────────────
    COLORS = ["#e74c3c", "#2ecc71", "#3498db", "#f39c12", "#9959b6"]
    color_map = {comm_id: COLORS[i]
                 for i, comm_id in enumerate(top_communities)}

    nodes = []
    for node in sample_set:
        comm_id = partition[node]
        cx, cy = community_centers[comm_id]

        # Compute the scattered position ONCE
        node_x = cx + np.random.uniform(-250, 250)
        node_y = cy + np.random.uniform(-150, 250)

        nodes.append({
            "id": str(node),
            "community": comm_id,
            "color": color_map[comm_id],
            "degree": G.degree(node),
            "x": node_x,
            "y": node_y,
            "fx": node_x,   # fx = fixed x — pins the node in place
            "fy": node_y,   # fy = fixed y — pins the node in place
        })

    # ── 5. Build edges within the sample ─────────────────────────────
    links = []
    for u, v in G.edges():
        if u in sample_set and v in sample_set:
            links.append({
                "source": str(u),
                "target": str(v)
            })

    return {
        "nodes": nodes,
        "links": links,
        "communities": [
            {"id": comm_id, "color": color_map[comm_id],
             "size": len(comm_nodes[comm_id])}
            for comm_id in top_communities
        ]
    }