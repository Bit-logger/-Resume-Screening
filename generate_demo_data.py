import os
import random
import uuid
import json

# Roles and their corresponding skills
ROLES = {
    "Backend Engineer": {
        "skills": ["Python", "Java", "Go", "FastAPI", "Django", "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "REST APIs"],
        "titles": ["Backend Engineer", "Senior Backend Engineer", "Software Engineer - Backend"],
    },
    "ML/Data Scientist": {
        "skills": ["Python", "SQL", "PyTorch", "TensorFlow", "Scikit-Learn", "Pandas", "NLP", "Computer Vision", "AWS SageMaker", "MLOps"],
        "titles": ["Data Scientist", "Machine Learning Engineer", "Senior ML Engineer", "AI Researcher"],
    },
    "Frontend Engineer": {
        "skills": ["JavaScript", "TypeScript", "React", "Vue.js", "HTML", "CSS", "TailwindCSS", "Next.js", "Redux", "Figma"],
        "titles": ["Frontend Engineer", "React Developer", "Senior Frontend Engineer", "UI Engineer"],
    },
    "DevOps Engineer": {
        "skills": ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "Jenkins", "GitHub Actions", "Linux", "Bash"],
        "titles": ["DevOps Engineer", "Site Reliability Engineer", "Cloud Engineer", "Infrastructure Engineer"],
    },
    "Product Manager": {
        "skills": ["Agile", "Scrum", "Jira", "Product Strategy", "Roadmapping", "A/B Testing", "Data Analysis", "Stakeholder Management", "UX Design"],
        "titles": ["Product Manager", "Senior Product Manager", "Technical Product Manager", "Group Product Manager"],
    }
}

COMPANIES = ["TechCorp", "Innovate LLC", "CloudSystems", "DataWorks", "GlobalTech", "Fintech Solutions", "HealthAI"]
UNIVERSITIES = ["State University", "Tech Institute of Technology", "Global University", "National College"]
DEGREES = ["B.S. Computer Science", "M.S. Computer Science", "B.A. Business Administration", "B.S. Information Technology"]

FIRST_NAMES = ["Alex", "Jordan", "Taylor", "Morgan", "Casey", "Riley", "Sam", "Jamie", "Drew", "Avery", "Blake", "Parker"]
LAST_NAMES = ["Smith", "Johnson", "Williams", "Jones", "Brown", "Davis", "Miller", "Wilson", "Moore", "Taylor", "Anderson", "Thomas"]

def generate_resume(role_name, seniority):
    name = f"{random.choice(FIRST_NAMES)} {random.choice(LAST_NAMES)}"
    role_data = ROLES[role_name]
    
    # Select skills based on seniority
    num_skills = random.randint(4, 7) if seniority == "Junior" else random.randint(7, 10)
    skills = random.sample(role_data["skills"], min(num_skills, len(role_data["skills"])))
    
    years_exp = random.randint(1, 3) if seniority == "Junior" else random.randint(4, 10)
    
    title = role_data["titles"][0] if seniority == "Junior" else role_data["titles"][1]
    
    resume_text = f"{name}\n"
    resume_text += f"Email: {name.lower().replace(' ', '.')}@example.com | Phone: 555-{random.randint(1000,9999)}\n\n"
    resume_text += "SUMMARY\n"
    resume_text += f"Experienced {title} with {years_exp} years of experience specializing in {', '.join(skills[:3])}. Passionate about building scalable solutions and driving impact.\n\n"
    
    resume_text += "EXPERIENCE\n"
    resume_text += f"{title} | {random.choice(COMPANIES)}\n"
    resume_text += f"Duration: {years_exp} years\n"
    resume_text += f"- Developed and maintained core systems using {skills[0]} and {skills[1]}.\n"
    resume_text += f"- Collaborated with cross-functional teams to deliver high-quality products.\n"
    if seniority != "Junior":
        resume_text += f"- Led a team of engineers to optimize infrastructure, reducing costs by 15%.\n"
        
    resume_text += "\nEDUCATION\n"
    resume_text += f"{random.choice(DEGREES)} | {random.choice(UNIVERSITIES)} | Graduated: {2024 - years_exp - 1}\n\n"
    
    resume_text += "SKILLS\n"
    resume_text += ", ".join(skills) + "\n"
    
    return resume_text

def generate_jd(role_name, seniority):
    role_data = ROLES[role_name]
    title = f"{seniority} {role_name}"
    
    min_exp = 1 if seniority == "Junior" else 5
    req_skills = random.sample(role_data["skills"], 4)
    pref_skills = random.sample([s for s in role_data["skills"] if s not in req_skills], min(3, len(role_data["skills"]) - 4))
    
    jd_text = f"Job Title: {title}\n"
    jd_text += f"Minimum Experience: {min_exp}+ years\n\n"
    jd_text += "About the Role:\n"
    jd_text += f"We are looking for a {title} to join our fast-paced engineering team. You will be responsible for designing and implementing critical systems.\n\n"
    
    jd_text += "Required Skills:\n"
    for s in req_skills:
        jd_text += f"- {s}\n"
        
    jd_text += "\nPreferred Skills:\n"
    for s in pref_skills:
        jd_text += f"- {s}\n"
        
    jd_text += "\nEducation Requirement:\nBachelor's degree in a relevant field.\n"
    
    return jd_text

def main():
    os.makedirs("data/demo_resumes", exist_ok=True)
    os.makedirs("data/demo_jds", exist_ok=True)
    
    roles = list(ROLES.keys())
    levels = ["Junior", "Mid/Senior"]
    
    # Generate 20 resumes
    for i in range(20):
        role = random.choice(roles)
        level = random.choice(levels)
        resume_text = generate_resume(role, level)
        with open(f"data/demo_resumes/resume_{i+1:02d}_{role.replace('/', '_').replace(' ', '_')}.txt", "w", encoding="utf-8") as f:
            f.write(resume_text)
            
    # Generate 5 JDs (one for each role archetype)
    for i, role in enumerate(roles):
        level = random.choice(levels)
        jd_text = generate_jd(role, level)
        with open(f"data/demo_jds/jd_{i+1:02d}_{role.replace('/', '_').replace(' ', '_')}.txt", "w", encoding="utf-8") as f:
            f.write(jd_text)

    print("Successfully generated 20 synthetic resumes and 5 job descriptions.")

if __name__ == "__main__":
    main()
