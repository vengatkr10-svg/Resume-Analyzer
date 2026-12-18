from django.urls import path
from .views import match_resume, dashboard, compare_resumes

urlpatterns = [
    path('<int:resume_id>/<int:job_id>/', match_resume, name='match_resume'),

    path('dashboard/', dashboard, name='dashboard'),

    path('compare/<int:job_id>/', compare_resumes, name='compare_resumes'),
]