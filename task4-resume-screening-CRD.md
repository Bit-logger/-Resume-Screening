# CRD — Content Requirements Document
**Resume Screening & Candidate Recommendation System — Task 4**

**What this document is:** every piece of data and content the system needs — schemas, taxonomies, sample/demo content, and UI copy. Read alongside the PRD (what to build) and TRD (how to build it).

---

## 1. Resume Data Schema
```json
{
  "candidate_id": "string (uuid)",
  "full_name": "string (synthetic)",
  "total_experience_years": "number",
  "education": [
    {"degree": "string", "field": "string", "institution": "string", "year": "number"}
  ],
  "skills": ["string"],
  "work_history": [
    {"title": "string", "company": "string", "duration_years": "number", "description": "string"}
  ],
  "certifications": ["string"],
  "raw_text": "string — original parsed text, retained for embedding + audit"
}
```

## 2. Job Description Data Schema
```json
{
  "jd_id": "string (uuid)",
  "title": "string",
  "required_skills": ["string"],
  "preferred_skills": ["string"],
  "min_experience_years": "number",
  "education_requirement": "string",
  "description_text": "string — full raw JD"
}
```

## 3. Skill Taxonomy (seed categories for extraction — not a strict whitelist)
| Category | Example entries |
|---|---|
| Programming Languages | Python, Java, JavaScript, C++, SQL |
| Frameworks/Libraries | React, FastAPI, Django, PyTorch, TensorFlow |
| Databases | PostgreSQL, MongoDB, Redis |
| Cloud/DevOps | AWS, Docker, Kubernetes, CI/CD |
| ML/AI | NLP, Computer Vision, LLMs, MLOps |
| Soft Skills | Communication, Leadership, Stakeholder management |

The extraction prompt should classify extracted skills into these categories where possible — this is what makes "matched vs. missing" comparisons clean later, rather than free-text fuzzy matching.

## 4. Demo Dataset Requirements
- **15–20 synthetic resumes** spanning 4–5 role archetypes: Backend Engineer, ML/Data Scientist, Frontend Engineer, DevOps Engineer, Product Manager — mixed junior/mid/senior levels.
- **3–5 demo JDs** matching those archetypes at varying seniority (e.g. "Senior Backend Engineer," "Junior Data Scientist").
- **All synthetic** — fabricated names and details. Never scrape or reuse a real person's real resume/LinkedIn data for this, even anonymized.
- Store as `.txt` or `.json` under `/data/demo_resumes/` and `/data/demo_jds/`. Parse + embed once at seed time and cache — don't re-run LLM extraction on every request (cost and latency).

## 5. Output Content Format (ranked result card)
- Candidate name
- Match score (0–100%, derived from similarity; see TRD §5 for the scaling formula)
- Matched skills — top 3–5, shown as tags
- Missing/gap skills — top 2–3, shown as tags
- One- to two-sentence AI-generated verdict, e.g.:
  *"Strong backend fit — 5 yrs Python/FastAPI experience matches the core requirement; lacks the Kubernetes experience listed as preferred."*

## 6. UI Copy (minimum viable — expand freely during build)
| Element | Copy |
|---|---|
| Page title | "Candidate Match" (rename freely) |
| JD input placeholder | "Paste the job description here…" |
| Submit button | "Find Matching Candidates" |
| Loading state | "Analyzing candidates…" |
| Empty state | "Paste a job description to see ranked candidates." |
| Error state | "Something went wrong — please try again." (log the real error server-side, don't surface it raw to the user) |

## 7. Data Privacy Note
The demo dataset and anything in the public repo/deployed instance must be entirely synthetic. Testing locally with your own real resume for personal curiosity is fine — but nothing containing a real person's real PII goes into the repo, the deployed demo, or the demo dataset.
