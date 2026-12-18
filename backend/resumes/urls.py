from django.urls import path
from .views import resume_list, resume_text

urlpatterns = [
    path('', resume_list, name='resume_list'),
    path('<int:id>/text/', resume_text, name='resume_text'),
]