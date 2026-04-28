from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import NextUpItem, DailyStreak, SkillRadarEntry
from .serializers import NextUpItemSerializer, DailyStreakSerializer, SkillRadarEntrySerializer


class NextUpItemsView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        items = NextUpItem.objects.filter(user=request.user)
        serializer = NextUpItemSerializer(items, many=True)
        return Response(serializer.data)


class DailyStreakView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        streak, created = DailyStreak.objects.get_or_create(
            user=request.user,
            defaults={
                'current_streak': 12,
                'best_streak': 15,
                'week_data': [True, True, True, True, True, False, False]
            }
        )
        serializer = DailyStreakSerializer(streak)
        return Response(serializer.data)


class SkillRadarView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        entries = SkillRadarEntry.objects.filter(user=request.user)
        if not entries.exists():
            default_data = [
                {'subject': 'Logic', 'score': 85},
                {'subject': 'Syntax', 'score': 70},
                {'subject': 'Architecture', 'score': 60},
                {'subject': 'Algorithms', 'score': 75},
                {'subject': 'Debugging', 'score': 90},
                {'subject': 'Design', 'score': 55},
            ]
            for d in default_data:
                SkillRadarEntry.objects.create(user=request.user, **d)
            entries = SkillRadarEntry.objects.filter(user=request.user)
        serializer = SkillRadarEntrySerializer(entries, many=True)
        return Response(serializer.data)


class DashboardSummaryView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        from courses.models import Enrollment
        from wallet.models import Wallet
        from community.models import LeaderboardEntry
        
        enrollments = Enrollment.objects.filter(user=request.user)
        wallet, _ = Wallet.objects.get_or_create(user=request.user)
        
        try:
            rank = LeaderboardEntry.objects.get(user=request.user, scope='global').rank
        except LeaderboardEntry.DoesNotExist:
            rank = 0
        
        return Response({
            'courses_in_progress': enrollments.filter(status='in_progress').count(),
            'courses_completed': enrollments.filter(status='completed').count(),
            'total_xp': sum(e.total_xp for e in enrollments),
            'edu_balance': wallet.edu_balance,
            'global_rank': rank,
            'session_time': '2h 34m today',
        })

