from .embedder import embed
from .vector_store import query
from .llm_client import generate_justification
import json
import os

CACHE_FILE = "../data/parsed_resumes_cache.json"

def get_candidate_details(candidate_id: str):
    """Fetches full candidate details from the cache."""
    if not os.path.exists(CACHE_FILE):
        return None
    with open(CACHE_FILE, "r") as f:
        candidates = json.load(f)
    for cand in candidates:
        if cand.get("candidate_id") == candidate_id:
            return cand
    return None

def get_all_candidates():
    """Fetches all candidates from the cache."""
    if not os.path.exists(CACHE_FILE):
        return []
    with open(CACHE_FILE, "r") as f:
        return json.load(f)

def get_dashboard_stats():
    """Returns high-level stats for the dashboard."""
    candidates = get_all_candidates()
    total_candidates = len(candidates)
    
    # Just mock some data for the demo
    recent_searches = 5
    avg_match_score = 72
    
    return {
        "total_candidates": total_candidates,
        "recent_searches": recent_searches,
        "avg_match_score": avg_match_score
    }

def rank_candidates(jd_text: str, top_k: int = 5):
    """
    1. Embeds JD
    2. Queries Chroma for top-K matches
    3. Calculates matched/missing skills deterministically
    4. Generates LLM justification for each
    5. Returns ranked list
    """
    jd_vector = embed(jd_text)
    matches = query(jd_vector, top_k=top_k)
    
    results = []
    jd_lower = jd_text.lower()
    
    for match in matches:
        candidate_id = match['candidate_id']
        score = match['score']
        metadata = match['metadata']
        name = metadata.get('name', 'Unknown')
        
        try:
            candidate_skills = json.loads(metadata.get('skills', '[]'))
        except:
            candidate_skills = []
            
        # Deterministic match: skill is in JD text
        matched_skills = [s for s in candidate_skills if s.lower() in jd_lower][:5]
        missing_skills = [] # Derived via LLM if needed
        
        full_profile = get_candidate_details(candidate_id) or {"name": name, "skills": candidate_skills}
        
        verdict = generate_justification(jd_text, full_profile, matched_skills, missing_skills)
        
        # Scaling score slightly for demo visuals
        match_percentage = min(100, max(0, int((score + 0.15) * 100)))
        
        results.append({
            "candidate_id": candidate_id,
            "name": name,
            "score": match_percentage,
            "matched_skills": matched_skills,
            "missing_skills": missing_skills,
            "verdict": verdict
        })
        
    results.sort(key=lambda x: x["score"], reverse=True)
    return results
