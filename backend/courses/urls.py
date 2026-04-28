from django.urls import path
from .views import (
    CourseListView, CourseDetailView, EnrollmentListView,
    EnrollmentDetailView, MyEnrollmentsView, UpdateLessonProgressView
)

urlpatterns = [
    path('', CourseListView.as_view(), name='course-list'),
    path('<int:pk>/', CourseDetailView.as_view(), name='course-detail'),
    path('enrollments/', EnrollmentListView.as_view(), name='enrollment-list'),
    path('enrollments/my/', MyEnrollmentsView.as_view(), name='my-enrollments'),
    path('enrollments/<int:pk>/', EnrollmentDetailView.as_view(), name='enrollment-detail'),
    path('progress/<int:lesson_id>/', UpdateLessonProgressView.as_view(), name='update-progress'),
]

