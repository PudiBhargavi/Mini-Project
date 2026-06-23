from src.services.recommendation_service import get_recommendations

data = get_recommendations(0)

for user, info in data[:5]:
    print(user, info)