from src.services.graph_service import get_graph
import networkx as nx


def get_degree_influencers():

    G = get_graph()

    degree = nx.degree_centrality(G)

    return sorted(
        degree.items(),
        key=lambda x: x[1],
        reverse=True
    )[:10]


def get_betweenness_influencers():

    G = get_graph()

    betweenness = nx.betweenness_centrality(
        G,
        k=100,
        seed=42
    )

    return sorted(
        betweenness.items(),
        key=lambda x: x[1],
        reverse=True
    )[:10]