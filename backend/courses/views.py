from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import Course, Lesson, Enrollment, LessonProgress
from .serializers import CourseSerializer, CourseListSerializer, EnrollmentSerializer, LessonProgressSerializer


class CourseListView(generics.ListAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseListSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Course.objects.all()
        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')
        if category and category != 'all':
            queryset = queryset.filter(category__iexact=category.replace(' ', '_'))
        if search:
            queryset = queryset.filter(title__icontains=search)
        return queryset


class CourseDetailView(generics.RetrieveAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]


class EnrollmentListView(generics.ListCreateAPIView):
    serializer_class = EnrollmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Enrollment.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class EnrollmentDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = EnrollmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Enrollment.objects.filter(user=self.request.user)


class MyEnrollmentsView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        enrollments = Enrollment.objects.filter(user=request.user)
        serializer = EnrollmentSerializer(enrollments, many=True)
        return Response(serializer.data)


class UpdateLessonProgressView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, lesson_id):
        enrollment_id = request.data.get('enrollment_id')
        enrollment = get_object_or_404(Enrollment, id=enrollment_id, user=request.user)
        lesson = get_object_or_404(Lesson, id=lesson_id)
        
        progress, created = LessonProgress.objects.get_or_create(
            enrollment=enrollment, lesson=lesson
        )
        progress.watched_seconds = request.data.get('watched_seconds', progress.watched_seconds)
        if request.data.get('completed'):
            progress.completed = True
        progress.save()
        
        return Response(LessonProgressSerializer(progress).data)

