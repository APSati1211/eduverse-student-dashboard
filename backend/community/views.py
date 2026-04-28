from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import ForumPost, Reply, LeaderboardEntry
from .serializers import ForumPostSerializer, ReplySerializer, LeaderboardEntrySerializer


class ForumPostListCreateView(generics.ListCreateAPIView):
    serializer_class = ForumPostSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ForumPost.objects.all()
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class ForumPostDetailView(generics.RetrieveAPIView):
    queryset = ForumPost.objects.all()
    serializer_class = ForumPostSerializer
    permission_classes = [permissions.IsAuthenticated]


class UpvotePostView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, pk):
        post = get_object_or_404(ForumPost, pk=pk)
        post.upvotes += 1
        post.save()
        return Response({'upvotes': post.upvotes})


class ReplyCreateView(generics.CreateAPIView):
    serializer_class = ReplySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        post = get_object_or_404(ForumPost, pk=self.kwargs['pk'])
        reply = serializer.save(author=self.request.user, post=post)
        post.replies_count += 1
        post.save()
        return reply


class LeaderboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        scope = request.query_params.get('scope', 'global')
        entries = LeaderboardEntry.objects.filter(scope=scope)
        serializer = LeaderboardEntrySerializer(entries, many=True, context={'request': request})
        return Response(serializer.data)

