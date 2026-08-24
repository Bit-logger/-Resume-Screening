# Kinetrexa Match: AI-Powered Resume Screening SaaS

Kinetrexa Match is a professional, AI-powered web application designed to revolutionize the recruitment process. It ingests a job description and a pool of resumes, then returns a ranked, **explainable** list of the best-fit candidates using advanced semantic similarity search and LLM-based skill analysis.

Gone are the days of brittle keyword matching. Kinetrexa Match understands the context of a candidate's experience and explains *why* they are a good fit for your open role.

## ✨ Key Features

- **Semantic Candidate Ranking:** Ranks candidates against a Job Description by genuine skill/experience fit (semantic), not just string overlap.
- **AI Skill Analysis & Verdicts:** Uses LLMs to generate a short justification (verdict) explaining why a candidate ranked where they did, along with explicit matched and missing skills.
- **Premium SaaS Dashboard:** A sleek, dark-mode multi-view dashboard with smooth animations.
- **Skill Gap Radar Charts:** Visually compare a candidate's skills against job requirements using interactive radar charts.
- **Candidate Pool Management:** Browse, search, and manage all parsed candidate profiles in one central view.

## 🏗 Architecture & Tech Stack

This project is built using a modern, scalable tech stack:

### Frontend
- **Framework:** React 19 + Vite
- **Routing:** React Router v7
- **Styling:** TailwindCSS v4 with a custom premium dark-mode, glassmorphism design system.
- **Data Visualization:** Recharts (Radar Charts)
- **Icons & Animations:** Lucide React & Framer Motion

### Backend
- **Framework:** FastAPI (Python)
- **Vector Database:** ChromaDB (for local vector storage and semantic search)
- **Embeddings:** `sentence-transformers` (all-MiniLM-L6-v2)
- **LLM Integration:** OpenRouter (GPT-4o-mini) for structured skill extraction and verdict generation.

## 🚀 Setup & Installation Instructions

To run this project locally, you will need to start both the backend API and the frontend development server.

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   # Windows
   python -m venv .venv
   .\.venv\Scripts\activate

   # macOS/Linux
   python3 -m venv .venv
   source .venv/bin/activate
   ```
3. Install the required dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure your environment variables:
   - Create a `.env` file in the `backend` directory.
   - Add your OpenRouter API Key:
     ```env
     LLM_API_KEY=your_openrouter_api_key_here
     ```
5. Seed the database with demo resumes:
   ```bash
   python -m app.seed_data
   ```
6. Start the FastAPI server:
   ```bash
   uvicorn app.main:app --port 8000
   ```
   *The backend will now be running at `http://localhost:8000`.*

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the Node.js dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will typically be running at `http://localhost:5173`.*

## 💡 Usage Guide

1. **Dashboard:** Start at the main dashboard to view your total candidate pool size and average match scores.
2. **Screening Matcher:** Navigate to the Matcher via the sidebar. Paste a detailed Job Description into the input area and click "Find Matches". The AI will embed the JD, query the vector database, and return a ranked list of candidates with AI-generated verdicts and skill gap radar charts.
3. **Candidate Pool:** View all parsed candidates in the system. Search for specific names or skills, and click on any candidate to view their comprehensive profile (work experience, education, and technical skills).

## 📄 License
This project is open-source and available under the MIT License.
