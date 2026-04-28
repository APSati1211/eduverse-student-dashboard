from django.urls import path
from .views import (
    CodingProblemListView, CodingProblemDetailView, RunCodeView,
    AssignmentListView, SubmissionListCreateView, MySubmissionsView
)

urlpatterns = [
    path('problems/', CodingProblemListView.as_view(), name='coding-problems'),
    path('problems/<int:pk>/', CodingProblemDetailView.as_view(), name='coding-problem-detail'),
    path('run/', RunCodeView.as_view(), name='run-code'),
    path('', AssignmentListView.as_view(), name='assignments'),
    path('submissions/', SubmissionListCreateView.as_view(), name='submissions'),
    path('submissions/my/', MySubmissionsView.as_view(), name='my-submissions'),
]

