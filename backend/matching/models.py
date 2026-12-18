from django.db import models
from resumes.models import Resume
from jobs.models import Job


class MatchResult(models.Model):

    resume = models.ForeignKey(
        Resume,
        on_delete=models.CASCADE
    )

    job = models.ForeignKey(
        Job,
        on_delete=models.CASCADE
    )

    match_score = models.FloatField(default=0)

    matching_skills = models.TextField(blank=True)

    missing_skills = models.TextField(blank=True)

    def __str__(self):
        return self.resume.name