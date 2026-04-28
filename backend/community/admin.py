from django.contrib import admin
from .models import ForumPost, Reply, LeaderboardEntry


@admin.register(ForumPost)
class ForumPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'upvotes', 'replies_count', 'is_answered', 'created_at']
    list_filter = ['is_answered']


@admin.register(Reply)
class ReplyAdmin(admin.ModelAdmin):
    list_display = ['post', 'author', 'created_at']


@admin.register(LeaderboardEntry)
class LeaderboardEntryAdmin(admin.ModelAdmin):
    list_display = ['user', 'scope', 'rank', 'xp', 'streak']
    list_filter = ['scope']

