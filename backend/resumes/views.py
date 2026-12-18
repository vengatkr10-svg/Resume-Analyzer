from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Resume
from .serializers import ResumeSerializer
from .parser import extract_text, extract_details


@api_view(['GET', 'POST'])
def resume_list(request):

    if request.method == 'GET':
        resumes = Resume.objects.all()
        serializer = ResumeSerializer(resumes, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = ResumeSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


@api_view(['GET'])
def resume_text(request, id):

    try:
        resume = Resume.objects.get(id=id)

        if not resume.resume_file:
            return Response({"error": "No PDF uploaded"})

        text = extract_text(resume.resume_file.path)

        details = extract_details(text)

        return Response({
            "resume_details": details,
            "extracted_text": text
        })

    except Resume.DoesNotExist:
        return Response(
            {"error": "Resume not found"},
            status=404
        )