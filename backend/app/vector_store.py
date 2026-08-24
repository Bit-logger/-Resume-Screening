# pyrefly: ignore [missing-import]
import chromadb
import os

CHROMA_PERSIST_DIR = os.getenv("CHROMA_PERSIST_DIR", "./chroma_data")

client = chromadb.PersistentClient(path=CHROMA_PERSIST_DIR)
collection = client.get_or_create_collection(name="resumes", metadata={"hnsw:space": "cosine"})

def add_candidate(candidate_id: str, vector: list[float], metadata: dict):
    """Adds a candidate's embedding and metadata to the vector store."""
    collection.add(
        ids=[candidate_id],
        embeddings=[vector],
        metadatas=[metadata]
    )

def query(vector: list[float], top_k: int = 5):
    """Queries the vector store for top-K matches."""
    if collection.count() == 0:
        return []
    
    results = collection.query(
        query_embeddings=[vector],
        n_results=top_k
    )
    
    matches = []
    if results['ids'] and len(results['ids']) > 0:
        for i in range(len(results['ids'][0])):
            matches.append({
                "candidate_id": results['ids'][0][i],
                "score": 1.0 - results['distances'][0][i], # convert cosine distance to similarity score
                "metadata": results['metadatas'][0][i]
            })
    return matches
