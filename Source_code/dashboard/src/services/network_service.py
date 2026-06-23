from src.services.graph_service import get_graph


def get_network_stats():

    G = get_graph()

    degrees = dict(G.degree())

    top_users = sorted(
        degrees.items(),
        key=lambda x: x[1],
        reverse=True
    )[:10]

    return {
        "nodes": G.number_of_nodes(),
        "edges": G.number_of_edges(),
        "top_users": top_users
    }