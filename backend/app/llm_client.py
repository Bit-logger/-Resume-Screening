import os
import json
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

LLM_API_KEY = os.getenv("LLM_API_KEY")

client = OpenAI(
  base_url="https://openrouter.ai/api/v1",
  api_key=LLM_API_KEY,
)

# We can default to a fast/cheap model for extraction
MODEL = os.getenv("LLM_MODEL", "openai/gpt-4o-mini")

def extract_skills(text: str) -> dict:
    """Uses LLM to extract structured fields into a JSON format matching Resume schema."""
    system_prompt = '''You are a resume parsing AI. Extract the candidate's information into a JSON object with the following keys:
- full_name (string)
- total_experience_years (number)
- education: list of objects with degree, field, institution, year (all strings except year which is number)
- skills: list of strings (map to categories like Programming Languages, Frameworks, Databases, Cloud/DevOps, ML/AI, Soft Skills)
- work_history: list of objects with title, company, duration_years (number), description
- certifications: list of strings

Output ONLY valid JSON without any markdown formatting like ```json or anything else. Just the raw JSON object.'''

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": text}
        ]
    )
    
    content = response.choices[0].message.content.strip()
    if content.startswith("```json"):
        content = content[7:-3].strip()
    elif content.startswith("```"):
        content = content[3:-3].strip()
        
    try:
        return json.loads(content)
    except Exception as e:
        print(f"Error parsing JSON: {e}")
        return None

def generate_justification(jd_text: str, candidate_data: dict, matched_skills: list, missing_skills: list) -> str:
    """Generates a 1-2 sentence verdict on the candidate's fit for the job."""
    system_prompt = "You are a recruitment AI. Write a 1-2 sentence verdict explaining why this candidate is or isn't a good fit for the job based on their matched and missing skills. Be concise and objective."
    
    user_prompt = f"Job Description:\n{jd_text}\n\nCandidate Profile (Matched Skills: {matched_skills}, Missing Skills: {missing_skills}):\n{json.dumps(candidate_data, indent=2)}"
    
    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ]
    )
    
    return response.choices[0].message.content.strip()
