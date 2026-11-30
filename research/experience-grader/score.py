"""Experience score (0-100) from a v2 grade. Weights LOCKED 2026-11-30 on dev channels before the held-out test."""
def num(v):
    try: return float(v)
    except Exception: return 0.0
W = {'turn': 1, 'story': 1, 'stakes': 1, 'reaction': 1, 'tell_someone': 1, 'conflict': 1}
def experience_score(g):
    pos = sum(W[k] * num(g.get(k)) for k in W)            # 0..30
    return round(100 * (pos + (5 - num(g.get('instruction')))) / 35, 1)   # instruction counts against
