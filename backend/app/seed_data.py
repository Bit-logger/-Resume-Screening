import os
import uuid
import json
from .parser import process_resume_file
from .embedder import embed
from .vector_store import add_candidate

# Run from backend directory, so path is ../data
RESUMES_DIR = "../data/demo_resumes"
CACHE_FILE = "../data/parsed_resumes_cache.json"

def main():
    print("Starting seed process...")
    if not os.path.exists(RESUMES_DIR):
        print(f"Directory {RESUMES_DIR} not found.")
        return
        
    # Check if cache exists to save LLM calls
    if os.path.exists(CACHE_FILE):
        print("Loading from cache...")
        with open(CACHE_FILE, "r") as f:
            candidates = json.load(f)
            
        for cand in candidates:
            print(f"Embedding cached candidate: {cand['full_name']}")
            vector = embed(cand['raw_text'])
            add_candidate(cand['candidate_id'], vector, {"name": cand['full_name'], "skills": json.dumps(cand['skills'])})
        print("Seed completed from cache.")
        return

    candidates_cache = []
    
    for filename in os.listdir(RESUMES_DIR):
        if filename.endswith(".txt") or filename.endswith(".pdf"):
            file_path = os.path.join(RESUMES_DIR, filename)
            print(f"Processing {filename}...")
            
            structured_data = process_resume_file(file_path)
            if structured_data:
                candidate_id = str(uuid.uuid4())
                structured_data["candidate_id"] = candidate_id
                
                candidates_cache.append(structured_data)
                
                vector = embed(structured_data["raw_text"])
                metadata = {
                    "name": structured_data.get("full_name", "Unknown"),
                    "skills": json.dumps(structured_data.get("skills", []))
                }
                add_candidate(candidate_id, vector, metadata)
                print(f"Added {structured_data.get('full_name')}")
                
    with open(CACHE_FILE, "w") as f:
        json.dump(candidates_cache, f, indent=2)
        
    print("Seed completed and cached.")

if __name__ == "__main__":
    main()
