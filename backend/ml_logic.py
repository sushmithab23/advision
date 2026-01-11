import random

def predict_ad_success(content: str, budget: float):
    # This simulates a real ML model. 
    # In a real scenario, you'd use a pre-trained model here.
    base_score = random.uniform(40, 70)
    if "offer" in content.lower() or "sale" in content.lower():
        base_score += 15
    if budget > 1000:
        base_score += 10
    return min(base_score, 100) # Max score 100