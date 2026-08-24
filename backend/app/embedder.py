# pyrefly: ignore [missing-import]
from sentence_transformers import SentenceTransformer

# Load model globally so it's only loaded once in memory
model = SentenceTransformer('all-MiniLM-L6-v2')

def embed(text: str) -> list[float]:
    """Generates a 384-dimensional embedding for the given text."""
    return model.encode(text).tolist()
