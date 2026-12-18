import fitz
import re


# PDF Text Extraction
def extract_text(file_path):

    document = fitz.open(file_path)

    text = ""

    for page in document:
        text += page.get_text()

    document.close()

    return text


# Resume Details Extraction
def extract_details(text):

    # Extract Name
    lines = text.strip().split("\n")
    name = lines[0].strip() if lines else "Not Found"

    # Extract Email
    email_match = re.search(
        r'[\w\.-]+@[\w\.-]+\.\w+',
        text
    )

    email = email_match.group() if email_match else "Not Found"

    # Extract Skills
    skill_list = [
        "HTML",
        "CSS",
        "Bootstrap",
        "JavaScript",
        "React",
        "Python",
        "Django",
        "SQL",
        "MySQL"
    ]

    found_skills = []

    for skill in skill_list:
        if re.search(r'\b' + re.escape(skill) + r'\b', text, re.IGNORECASE):
            found_skills.append(skill)

    # Extract Education
    education_list = [
        "B.Com",
        "B.Sc",
        "BCA",
        "BBA",
        "MCA",
        "M.Com",
        "HSC",
        "SSLC"
    ]

    found_education = []

    for education in education_list:
        if re.search(re.escape(education), text, re.IGNORECASE):
            found_education.append(education)

    return {
        "name": name,
        "email": email,
        "skills": found_skills,
        "education": found_education
    }