# Project Report: Resume Screening & Candidate Recommendation System

## Approach & Design Decisions
For this project, I chose to implement a semantic similarity search augmented with LLM-based structured extraction and reasoning. This represents a significant improvement over traditional ATS keyword matching.

### 1. Embeddings + Vector Search (ChromaDB)
Instead of matching exact keywords, we embed both the Candidate Profile and the Job Description using `sentence-transformers`. ChromaDB then allows us to perform a cosine similarity search to find candidates whose experience conceptually matches the JD, even if they used different terminology.

### 2. LLM Extraction & Justification
To provide explainability, we use an LLM (via OpenRouter) at two stages:
1. **Extraction (Seed Time):** We parse unstructured resume text and use the LLM to cleanly extract skills, experience, and education into a structured JSON schema.
2. **Justification (Query Time):** For the top-K retrieved candidates, we send the candidate's matched/missing skills to the LLM to generate a concise 1-2 sentence verdict on their fit. This solves the "black-box" problem of vector search by explaining the match to the recruiter.

### 3. Future Improvements (Stretch Goals)
With more time, I would add:
- **Cross-Encoder Re-ranking:** Re-ranking the top-K results using a cross-encoder model to improve precision.
- **Dynamic File Uploads:** Allowing users to drag-and-drop new PDF resumes in the UI rather than relying on a seeded dataset.
- **Automated Evaluation:** Implementing a script to evaluate retrieval quality (Precision@K) on a labeled dataset.
