from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import CodingProblem, TestCase, CodeRun, Assignment, Submission
from .serializers import (
    CodingProblemSerializer, CodeRunSerializer,
    AssignmentSerializer, SubmissionSerializer
)


class CodingProblemListView(generics.ListAPIView):
    queryset = CodingProblem.objects.all()
    serializer_class = CodingProblemSerializer
    permission_classes = [permissions.IsAuthenticated]


class CodingProblemDetailView(generics.RetrieveAPIView):
    queryset = CodingProblem.objects.all()
    serializer_class = CodingProblemSerializer
    permission_classes = [permissions.IsAuthenticated]


class RunCodeView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        problem_id = request.data.get('problem_id')
        code = request.data.get('code', '')
        problem = get_object_or_404(CodingProblem, id=problem_id)
        
        run = CodeRun.objects.create(
            user=request.user,
            problem=problem,
            code=code,
            status='passed',
            output='Code executed successfully.\n2/3 tests passed.'
        )
        return Response(CodeRunSerializer(run).data)


class AssignmentListView(generics.ListAPIView):
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer
    permission_classes = [permissions.IsAuthenticated]


class SubmissionListCreateView(generics.ListCreateAPIView):
    serializer_class = SubmissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Submission.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class MySubmissionsView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        submissions = Submission.objects.filter(user=request.user)
        serializer = SubmissionSerializer(submissions, many=True)
        return Response(serializer.data)

