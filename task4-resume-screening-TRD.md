# TRD — Technical Requirements Document
**Resume Screening & Candidate Recommendation System — Task 4**

---

## 1. Architecture Overview
```
Resume/JD text --> Parser --> Structured JSON --> Embedder --> Vector Store (Chroma)
JD text --> Embedder --> similarity query against Chroma --> top-K candidate_ids
top-K profiles + JD --> LLM --> justification text (+ optional rerank)
--> API response --> Frontend renders ranked list
```
Frontend (React SPA) ↔ FastAPI backend ↔ [Parser, Embedder, VectorStore, LLM Client] ↔ local Chroma DB (persisted) + demo dataset files.

## 2. Tech Stack (default — deviate only if something breaks, and document why)
| Layer | Choice | Why |
|---|---|---|
| Backend | Python 3.11+, FastAPI, Uvicorn | Fast to scaffold, async-friendly, plays well with agentic coding tools |
| Frontend | React (Vite) + Tailwind, single-page app | Looks like product engineering, not a data-science prototype |
| Embeddings | `sentence-transformers`, model `all-MiniLM-L6-v2` | Local, CPU-friendly, **no API key needed** — removes a failure point during a time-boxed build |
| Vector store | ChromaDB, embedded/persistent mode | No external account/signup required, runs on local disk |
| LLM | Abstracted via `llm_client.py`, provider chosen via `LLM_PROVIDER` env var (openai / anthropic / gemini) | Use whichever key you already have ready — don't burn build time on a new signup |
| PDF parsing | `pdfplumber` | Simple, reliable text extraction |
| Deployment | Backend → Render (Web Service); Frontend → Vercel (static build) | See §8 for why the backend is NOT on Vercel |

**Hour-2 fallback (only if the React frontend isn't working by then):** drop to a single-file Streamlit app that imports `ranking.py` directly (skip the API layer entirely — call the ranking function in-process). Still satisfies "Working Web Application." Don't let frontend polish block a working demo.

## 3. System Components
| File | Responsibility |
|---|---|
| `parser.py` | Extracts raw text (PDF/txt) → LLM-extracts structured fields into the Resume schema (CRD §1) |
| `embedder.py` | Wraps sentence-transformers: `embed(text) -> vector` |
| `vector_store.py` | Chroma wrapper: `add(candidate_id, vector, metadata)`, `query(vector, top_k) -> [(candidate_id, score)]` |
| `llm_client.py` | Single interface: `extract_skills(text)`, `generate_justification(jd, candidate)`, optionally `rerank(jd, candidates)` |
| `ranking.py` | Orchestrates: embed JD → query vector store → fetch top-K profiles → matched/missing skills → justification → assemble response |
| `main.py` | FastAPI app, routes |
| `seed_data.py` | One-time script: parses `/data/demo_resumes/*` → embeds → populates Chroma |
| `schemas.py` | Pydantic models matching CRD §1–2 exactly |

## 4. API Specification
**`POST /api/rank`**
- Request: `{"jd_text": "string"}`
- Response:
```json
{
  "results": [
    {
      "candidate_id": "string",
      "name": "string",
      "score": 0-100,
      "matched_skills": ["string"],
      "missing_skills": ["string"],
      "verdict": "string"
    }
  ]
}
```

**`GET /api/candidates/{candidate_id}`** → full structured resume schema (CRD §1)

**`GET /api/health`** → `{"status": "ok"}`

## 5. Scoring
Convert cosine similarity (0–1) to a 0–100 match score via simple linear scaling. Document the exact formula used in the README — don't oversell precision on a demo-scale dataset; the point is relative ranking, not a "true" percentage.

## 6. Repository Structure
```
/backend
  /app
    main.py
    parser.py
    embedder.py
    vector_store.py
    llm_client.py
    ranking.py
    seed_data.py
    schemas.py
  /data
    /demo_resumes/
    /demo_jds/
  requirements.txt
/frontend
  /src
    App.jsx
    components/  (JDInput, ResultsList, CandidateCard, CandidateDetail)
  package.json
  tailwind.config.js
README.md
PROJECT_REPORT.md
```

## 7. Environment Variables
| Variable | Purpose |
|---|---|
| `LLM_PROVIDER` | `openai` \| `anthropic` \| `gemini` |
| `LLM_API_KEY` | Key for the chosen provider |
| `CHROMA_PERSIST_DIR` | e.g. `./chroma_data` |
| `PORT` | Backend port |
| `VITE_API_BASE_URL` | Frontend → deployed backend URL |

## 8. Non-Functional Requirements
- Demo-scale only: ~15–20 resumes; <5s response time per rank request is acceptable.
- Graceful failure: malformed PDF or LLM API error → clear error response, never a crash.
- Server-side logging to stdout is sufficient — no logging service needed.
- No auth/security hardening beyond basic input validation — this is a demo, state that explicitly in the README so it isn't mistaken for an oversight.

## 9. Deployment Plan
- **Backend → Render:** push `/backend`, connect repo, set env vars, deploy as a Web Service (`uvicorn app.main:app --host 0.0.0.0 --port $PORT`). Enable CORS for the Vercel frontend origin.
- **Frontend → Vercel:** push `/frontend`, connect repo, set `VITE_API_BASE_URL` to the Render backend URL, deploy.
- **Why not backend-on-Vercel:** Vercel's serverless functions have deployment-size and execution-time limits that don't suit `sentence-transformers`/`torch`-sized dependencies well. Splitting this way still satisfies the internship's "deploy on Vercel/Netlify" instruction for the user-facing app, while keeping the ML backend on infrastructure built for it.

## 10. Testing Requirements (minimal, time-boxed)
- 1 smoke test: seed data loads without error.
- 1 unit test: `ranking.py` returns a correctly shaped response for a sample JD.
- Manual end-to-end check before marking done (see Implementation Plan, Definition of Done).
