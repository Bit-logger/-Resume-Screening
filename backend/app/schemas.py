from pydantic import BaseModel
from typing import List

class Education(BaseModel):
    degree: str
    field: str
    institution: str
    year: int

class WorkHistory(BaseModel):
    title: str
    company: str
    duration_years: float
    description: str

class Resume(BaseModel):
    candidate_id: str
    full_name: str
    total_experience_years: float
    education: List[Education]
    skills: List[str]
    work_history: List[WorkHistory]
    certifications: List[str]
    raw_text: str

class JobDescription(BaseModel):
    jd_id: str
    title: str
    required_skills: List[str]
    preferred_skills: List[str]
    min_experience_years: float
    education_requirement: str
    description_text: str
