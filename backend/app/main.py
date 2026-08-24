from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .ranking import rank_candidates, get_candidate_details, get_all_candidates, get_dashboard_stats
import logging

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Resume Screening API")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to Vercel domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RankRequest(BaseModel):
    jd_text: str

@app.post("/api/rank")
def api_rank(request: RankRequest):
    if not request.jd_text.strip():
        raise HTTPException(status_code=400, detail="JD text cannot be empty.")
    
    try:
        results = rank_candidates(request.jd_text, top_k=5)
        return {"results": results}
    except Exception as e:
        logging.error(f"Error ranking candidates: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/api/candidates/{candidate_id}")
def api_candidate(candidate_id: str):
    candidate = get_candidate_details(candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return candidate

@app.get("/api/candidates")
def api_all_candidates():
    candidates = get_all_candidates()
    return {"candidates": candidates}

@app.get("/api/dashboard/stats")
def api_dashboard_stats():
    stats = get_dashboard_stats()
    return stats

@app.get("/api/health")
def api_health():
    return {"status": "ok"}
