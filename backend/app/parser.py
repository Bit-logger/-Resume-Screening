# pyrefly: ignore [missing-import]
import pdfplumber
import os
from .llm_client import extract_skills

def parse_pdf(file_path: str) -> str:
    """Extracts raw text from a PDF file."""
    text = ""
    try:
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
    except Exception as e:
        print(f"Error reading PDF {file_path}: {e}")
    return text

def parse_txt(file_path: str) -> str:
    """Extracts raw text from a TXT file."""
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read()
    except Exception as e:
        print(f"Error reading TXT {file_path}: {e}")
        return ""

def process_resume_file(file_path: str) -> dict:
    """Reads a file and uses LLM to extract structured data."""
    if file_path.endswith('.pdf'):
        text = parse_pdf(file_path)
    elif file_path.endswith('.txt'):
        text = parse_txt(file_path)
    else:
        print(f"Unsupported file format: {file_path}")
        return None
        
    if not text.strip():
        return None
        
    structured_data = extract_skills(text)
    if structured_data:
        structured_data["raw_text"] = text
    return structured_data
