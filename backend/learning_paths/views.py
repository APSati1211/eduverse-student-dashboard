from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import SkillNode, SkillEdge, UserNodeProgress
from .serializers import SkillNodeSerializer, SkillEdgeSerializer, SkillTreeSerializer, UserNodeProgressSerializer


class SkillTreeView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        nodes = SkillNode.objects.all()
        edges = SkillEdge.objects.all()
        user_progress = UserNodeProgress.objects.filter(user=request.user)
        
        # If user has no progress yet, create entries for all nodes
        if not user_progress.exists():
            for node in nodes:
                UserNodeProgress.objects.create(user=request.user, node=node, status=node.status, mastery=node.mastery)
            user_progress = UserNodeProgress.objects.filter(user=request.user)
        
        serializer = SkillTreeSerializer({
            'nodes': nodes,
            'edges': edges,
            'user_progress': user_progress
        })
        return Response(serializer.data)


class UpdateNodeProgressView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, node_id):
        node = get_object_or_404(SkillNode, id=node_id)
        progress, created = UserNodeProgress.objects.get_or_create(
            user=request.user, node=node,
            defaults={'status': node.status, 'mastery': node.mastery}
        )
        progress.status = request.data.get('status', progress.status)
        progress.mastery = request.data.get('mastery', progress.mastery)
        progress.save()
        return Response(UserNodeProgressSerializer(progress).data)

