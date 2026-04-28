from django.urls import path
from .views import (
    NextUpItemsView, DailyStreakView,
    SkillRadarView, DashboardSummaryView
)

urlpatterns = [
    path('next-up/', NextUpItemsView.as_view(), name='next-up'),
    path('streak/', DailyStreakView.as_view(), name='daily-streak'),
    path('radar/', SkillRadarView.as_view(), name='skill-radar'),
    path('summary/', DashboardSummaryView.as_view(), name='dashboard-summary'),
]

