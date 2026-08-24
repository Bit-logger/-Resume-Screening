# PRD — Resume Screening & Candidate Recommendation System
**Kinetrexa AI/ML Internship — Task 4 Deliverable**
**Build mode:** Single session (~4 hrs), agent-assisted. Companion docs: CRD (content/data), TRD (technical), Implementation Plan (build runbook).

---

## 1. Overview
An AI-powered web application that ingests a job description and a pool of resumes, then returns a ranked, **explainable** list of the best-fit candidates using semantic similarity search and LLM-based skill analysis — not keyword matching.

## 2. Problem Statement
Manual resume screening is slow and keyword-brittle: a recruiter searching for "Python" misses a candidate who wrote "built data pipelines in Django/Flask." Semantic search plus structured skill extraction catches these matches and explains *why* a candidate ranked where they did, instead of returning a black-box score.

## 3. Goals
- **G1:** Parse unstructured resume text into structured, queryable candidate profiles.
- **G2:** Rank candidates against a JD by genuine skill/experience fit (semantic), not string overlap.
- **G3:** Make every ranking explainable — matched skills, missing skills, one-line verdict.
- **G4:** Ship as a deployed, working web app — not a notebook.

## 4. Success Criteria
- End-to-end demo works: JD in → ranked, justified candidate list out.
- Code is inspectable — someone can read `ranking.py` and understand the pipeline in under 5 minutes.
- Publicly deployed and reachable via a live URL.
- Meets 100% of Kinetrexa's stated Task 4 deliverables (§9).

## 5. Target User
Primary persona: a recruiter/hiring manager screening a resume pool against one open role. No real user testing needed — build for this demo persona.

## 6. Core Features → Internship Requirement Mapping
| Kinetrexa's required "Key Feature" | How this system delivers it |
|---|---|
| Resume Parsing | Raw resume text/PDF → structured schema via LLM extraction |
| Natural Language Processing (NLP) | Embeddings + LLM extraction used throughout the pipeline |
| Skill Extraction | LLM-based structured extraction against a defined skill taxonomy (see CRD §3) |
| Candidate Ranking | Cosine-similarity ranking over resume/JD embeddings |
| Similarity Analysis | Vector search (Chroma) between JD embedding and resume embeddings |
| Recommendation Engine | Top-K ranked output with match %, matched/missing skills, AI verdict |

## 7. User Stories
- As a recruiter, I can paste a job description and get ranked candidates back.
- As a recruiter, I can see *why* a candidate ranked where they did — not just a number.
- As a recruiter, I can click into a candidate to see their full parsed profile.
- As a reviewer (Kinetrexa, or a future interviewer), I can read the README and understand the architecture without reading all the code.

## 8. User Flow
1. Landing page → JD input (textarea) → "Find Matching Candidates" button.
2. Backend embeds the JD → queries the vector store of pre-loaded demo resumes → gets top-K matches.
3. For each top-K candidate, backend generates a short LLM justification (matched/missing skills, verdict).
4. Frontend renders a ranked list: name, match score, top matched skills, top gaps, one-line verdict.
5. Clicking a candidate opens a detail view: full parsed profile (experience, education, all skills).

## 9. Scope

### MUST-HAVE (MVP — required to satisfy Kinetrexa's deliverables)
- JD input (paste text)
- Demo dataset of pre-parsed synthetic resumes, seeded into the vector store
- Resume parsing → structured schema (LLM extraction)
- Embedding + vector similarity ranking
- Matched/missing skill computation
- LLM-generated one-line justification per top-K result
- Web UI: ranked list + candidate detail view
- README + Project Report + demo dataset shipped in repo
- Live deployment (backend + frontend reachable via public URL)

### STRETCH (only after every MUST item above is done *and deployed*)
- LLM-as-judge or cross-encoder re-ranking of top-K (beyond pure cosine similarity)
- Side-by-side candidate comparison view
- Drag-and-drop bulk resume upload (beyond the seeded demo set)
- CSV/PDF export of ranked results
- Automated retrieval-quality eval (precision@K on a hand-labeled mini test set)

### OUT OF SCOPE (explicitly excluded — do not build)
- User accounts / authentication / multi-tenancy
- Persistent multi-user database (a single shared demo instance is fine)
- Real ATS integrations
- Mobile app

## 10. Assumptions & Constraints
- Single build session (~4 hrs), agent-assisted — favor fast, proven patterns over novel architecture.
- Demo dataset is 100% synthetic — no real people's PII (see CRD §7).
- No auth/multi-tenancy — one shared demo instance.
- An LLM API key is available (provider-agnostic — see TRD §2 for the abstraction).

## 11. Deliverables Mapping (Kinetrexa's exact wording)
| Kinetrexa deliverable | Satisfied by |
|---|---|
| Public GitHub Repository | Repo made public, clean commit history |
| Source Code | Full backend + frontend code |
| Working Web Application | Live deployed app (not just localhost) |
| README Documentation | Architecture, setup, screenshots, live link |
| Project Documentation | `PROJECT_REPORT.md` + this PRD/CRD/TRD set |
| Demo Dataset | Synthetic resumes + JDs shipped under `/data` |
