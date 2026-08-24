# Implementation Plan — Task 4: Resume Screening & Candidate Recommendation System
Single-session build runbook — follow top to bottom. **MUST** items are required to satisfy Kinetrexa's deliverables. **STRETCH** items only after every MUST item is done *and deployed*. This is a build order, not a calendar — execute it in one sitting.

---

## Step 0 — Setup *(~15 min, MUST)*
- Create a public GitHub repo, init with README stub + `.gitignore` (Python + Node)
- Scaffold `/backend` (FastAPI) and `/frontend` (Vite + React + Tailwind) per TRD §6
- Install backend deps: `fastapi uvicorn sentence-transformers chromadb pdfplumber pydantic python-dotenv` + one LLM SDK matching whichever key is available
- Create `.env` with `LLM_PROVIDER` + `LLM_API_KEY`

## Step 1 — Data Layer *(~20 min, MUST)*
- Generate 15–20 synthetic demo resumes + 3–5 demo JDs per CRD §4 (can be LLM-generated, saved as `.txt`/`.json` under `/data`)
- Define pydantic schemas in `schemas.py` matching CRD §1–2 exactly

## Step 2 — Resume Parsing *(~30 min, MUST)*
- `parser.py`: extract raw text (`pdfplumber` for PDFs, direct read for `.txt`)
- LLM extraction prompt: raw text → structured JSON matching the Resume schema (use JSON mode/structured output if the chosen LLM supports it)
- Validate output against the pydantic schema; log and skip on failure — don't let one bad record crash the seed run

## Step 3 — Embedding + Vector Store *(~20 min, MUST)*
- `embedder.py`: wrap sentence-transformers
- `vector_store.py`: Chroma client, persistent directory, `add()`/`query()` wrappers
- `seed_data.py`: parse all demo resumes → embed → populate Chroma. **Run this before first API test.**

## Step 4 — Skill Taxonomy Mapping *(~15 min, MUST)*
- Confirm the parser's LLM prompt tags extracted skills against the CRD §3 taxonomy — this is what makes matched/missing skill sets clean rather than fuzzy string comparisons

## Step 5 — Ranking Engine *(~30 min, MUST)*
- `ranking.py`: embed incoming JD → `vector_store.query(top_k=5-10)` → candidate_ids + similarity scores
- Matched/missing skills: simple set logic (JD required/preferred skills ∩/− candidate skills) — deterministic, not LLM-based, for speed
- Convert similarity to a 0–100 match score (TRD §5); document the formula in the README

## Step 6 — Justification Generation *(~20 min, MUST)*
- `llm_client.generate_justification(jd, candidate)` — short prompt, 1–2 sentence verdict per CRD §5
- Call only for the top-K results, never the full pool — keeps latency and cost sane

## Step 7 — STRETCH: Re-ranking *(only if Steps 0–6 are fully working AND deployed)*
- `llm_client.rerank(jd, top_k_candidates)` — LLM-as-judge reorders top-K, or swap in a cross-encoder model
- Wire in behind a flag so it can be switched off if it causes problems late in the build

## Step 8 — API Layer *(~20 min, MUST)*
- `main.py`: implement `/api/rank`, `/api/candidates/{id}`, `/api/health` per TRD §4
- Enable CORS for the frontend origin
- Manually test via FastAPI's `/docs` before touching the frontend

## Step 9 — Frontend *(~45 min, MUST)*
- JD input component (textarea + submit)
- Results list (ranked cards: name, score, matched/missing skill tags, verdict)
- Candidate detail view (click-through to full profile)
- Loading/empty/error states per CRD §6
- Wire to backend via `VITE_API_BASE_URL`
- **Checkpoint:** if this isn't working by hour 2, switch to the Streamlit fallback (TRD §2) rather than losing more time here

## Step 10 — Integration Test *(~15 min, MUST)*
- Full local run: seed → start backend → start frontend → paste a demo JD → confirm ranked results render with justifications
- Try at least 2 different JDs (different role archetypes) to confirm ranking actually shifts sensibly between them

## Step 11 — Documentation *(~20 min, MUST)*
- `README.md`: what it does, architecture diagram (ASCII is fine), setup/run instructions, screenshot(s), live demo link
- `PROJECT_REPORT.md`: brief write-up — approach, key design decisions (why embeddings + LLM extraction over keyword matching), what you'd add with more time (mention stretch items here even if unbuilt — shows awareness, costs nothing)

## Step 12 — Deployment *(~30 min, MUST)*
- Push `/backend` and `/frontend` to the public repo
- Deploy backend to Render, set env vars, confirm `/api/health` responds on the public URL
- Deploy frontend to Vercel, set `VITE_API_BASE_URL`, confirm the live app works end-to-end
- Update the README with live links

## Step 13 — Final Definition of Done
Check every one of these against Kinetrexa's exact deliverable list before calling it finished:
- [ ] Public GitHub Repository
- [ ] Source Code (backend + frontend)
- [ ] Working Web Application — deployed, reachable via public URL
- [ ] README Documentation
- [ ] Project Documentation (`PROJECT_REPORT.md` + the PRD/CRD/TRD set)
- [ ] Demo Dataset (`/data`, fully synthetic)

---

## Time Budget Reality Check
Steps 0–13 (MUST only) run to roughly **4–4.5 hours** of focused work even with agent assistance — tight but doable if Step 7 is skipped entirely on this pass. If you're at hour 3 and the frontend still isn't done, **cut frontend scope** (single-page results table, no detail view) rather than cutting backend/ranking quality — the ranking logic is what actually gets probed in an interview; the frontend just needs to not look broken.
