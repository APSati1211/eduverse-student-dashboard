from django.urls import path
from .views import (
    ForumPostListCreateView, ForumPostDetailView,
    UpvotePostView, ReplyCreateView, LeaderboardView
)

urlpatterns = [
    path('posts/', ForumPostListCreateView.as_view(), name='forum-posts'),
    path('posts/<int:pk>/', ForumPostDetailView.as_view(), name='forum-post-detail'),
    path('posts/<int:pk>/upvote/', UpvotePostView.as_view(), name='upvote-post'),
    path('posts/<int:pk>/reply/', ReplyCreateView.as_view(), name='reply-post'),
    path('leaderboard/', LeaderboardView.as_view(), name='leaderboard'),
]

