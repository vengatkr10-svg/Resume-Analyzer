from rest_framework.decorators import api_view
from rest_framework.response import Response

from resumes.models import Resume
from jobs.models import Job
from .models import MatchResult
from resumes.parser import extract_text, extract_details


# Resume Matching
@api_view(['GET'])
def match_resume(request, resume_id, job_id):

    try:
        resume = Resume.objects.get(id=resume_id)
        job = Job.objects.get(id=job_id)

        if not resume.resume_file:
            return Response(
                {"error": "Resume PDF not uploaded"},
                status=400
            )

        # Extract resume details
        text = extract_text(resume.resume_file.path)
        details = extract_details(text)

        resume_skills = details['skills']

        # Get job required skills
        job_skills = [
            skill.strip()
            for skill in job.required_skills.split(',')
            if skill.strip()
        ]

        # Compare skills
        matching_skills = []
        missing_skills = []

        for skill in job_skills:

            if skill.lower() in [
                s.lower() for s in resume_skills
            ]:
                matching_skills.append(skill)
            else:
                missing_skills.append(skill)

        # Calculate score
        if len(job_skills) > 0:
            score = (
                len(matching_skills) / len(job_skills)
            ) * 100
        else:
            score = 0

        score = round(score, 2)

        # Explanation
        if score >= 75:
            explanation = (
                "Excellent Match! Candidate has most "
                "of the required skills."
            )

        elif score >= 50:
            explanation = (
                "Good Match! Candidate has some required "
                "skills but needs improvement."
            )

        else:
            explanation = (
                "Low Match! Candidate needs to improve "
                "more required skills."
            )

        # Save result
        MatchResult.objects.create(
            resume=resume,
            job=job,
            match_score=score,
            matching_skills=', '.join(matching_skills),
            missing_skills=', '.join(missing_skills)
        )

        return Response({
            "candidate": resume.name,
            "job": job.title,
            "match_score": score,
            "matching_skills": matching_skills,
            "missing_skills": missing_skills,
            "explanation": explanation
        })

    except Resume.DoesNotExist:
        return Response(
            {"error": "Resume not found"},
            status=404
        )

    except Job.DoesNotExist:
        return Response(
            {"error": "Job not found"},
            status=404
        )


# Recruitment Dashboard
@api_view(['GET'])
def dashboard(request):

    results = MatchResult.objects.select_related(
        'resume', 'job'
    ).all()

    data = []

    for result in results:

        data.append({
            "candidate_name": result.resume.name,
            "email": result.resume.email,
            "job_title": result.job.title,
            "company": result.job.company,
            "match_score": result.match_score,
            "matching_skills": result.matching_skills,
            "missing_skills": result.missing_skills
        })

    return Response(data)


# Multiple Resume Comparison
@api_view(['GET'])
def compare_resumes(request, job_id):

    try:
        job = Job.objects.get(id=job_id)

        resumes = Resume.objects.all()

        job_skills = [
            skill.strip().lower()
            for skill in job.required_skills.split(",")
            if skill.strip()
        ]

        results = []

        for resume in resumes:

            if not resume.resume_file:
                continue

            text = extract_text(resume.resume_file.path)
            details = extract_details(text)

            resume_skills = [
                skill.lower()
                for skill in details["skills"]
            ]

            matching_skills = [
                skill for skill in job_skills
                if skill in resume_skills
            ]

            missing_skills = [
                skill for skill in job_skills
                if skill not in resume_skills
            ]

            if len(job_skills) > 0:
                score = (
                    len(matching_skills) / len(job_skills)
                ) * 100
            else:
                score = 0

            if score >= 75:
                explanation = "Excellent Match!"

            elif score >= 50:
                explanation = "Good Match!"

            else:
                explanation = "Low Match!"

            results.append({
                "candidate_name": resume.name,
                "email": resume.email,
                "job_title": job.title,
                "company": job.company,
                "match_score": round(score, 2),
                "matching_skills": matching_skills,
                "missing_skills": missing_skills,
                "explanation": explanation
            })

        # Highest score first
        results.sort(
            key=lambda item: item["match_score"],
            reverse=True
        )

        return Response(results)

    except Job.DoesNotExist:
        return Response(
            {"error": "Job not found"},
            status=404
        )