from django.db import models
from django.conf import settings


class ForumPost(models.Model):
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='forum_posts')
    title = models.CharField(max_length=255)
    preview = models.TextField(blank=True, default='')
    content = models.TextField(blank=True, default='')
    tags = models.CharField(max_length=255, blank=True, default='')
    upvotes = models.PositiveIntegerField(default=0)
    replies_count = models.PositiveIntegerField(default=0)
    is_answered = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title


class Reply(models.Model):
    post = models.ForeignKey(ForumPost, on_delete=models.CASCADE, related_name='replies')
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='forum_replies')
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['created_at']
    
    def __str__(self):
        return f"Reply to {self.post.title}"


class LeaderboardEntry(models.Model):
    SCOPE_CHOICES = [
        ('global', 'Global'),
        ('org', 'Organization'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='leaderboard_entries')
    scope = models.CharField(max_length=20, choices=SCOPE_CHOICES, default='global')
    rank = models.PositiveIntegerField(default=0)
    xp = models.PositiveIntegerField(default=0)
    streak = models.PositiveIntegerField(default=0)
    badge = models.CharField(max_length=20, blank=True, default='')
    
    class Meta:
        unique_together = ('user', 'scope')
        ordering = ['scope', 'rank']
    
    def __str__(self):
        return f"{self.user.email} - {self.scope} #{self.rank}"

