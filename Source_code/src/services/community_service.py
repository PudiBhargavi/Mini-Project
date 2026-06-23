import community as community_louvain
from src.services.graph_service import get_graph

_partition = None

def get_communities():

    global _partition

    if _partition is None:

        G = get_graph()

        _partition = community_louvain.best_partition(G)

        print("Communities Found:",
              len(set(_partition.values())))

    return _partition