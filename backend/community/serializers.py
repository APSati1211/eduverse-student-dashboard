from rest_framework import serializers
from .models import ForumPost, Reply, LeaderboardEntry


class ReplySerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.name', read_only=True)
    author_initials = serializers.SerializerMethodField()
    
    class Meta:
        model = Reply
        fields = ['id', 'post', 'author', 'author_name', 'author_initials', 'content', 'created_at']
        read_only_fields = ('author',)
    
    def get_author_initials(self, obj):
        name = obj.author.name or obj.author.email
        parts = name.split()
        return ''.join([p[0] for p in parts[:2]]).upper()


class ForumPostSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.name', read_only=True)
    author_initials = serializers.SerializerMethodField()
    time_ago = serializers.SerializerMethodField()
    tag_list = serializers.SerializerMethodField()
    
    class Meta:
        model = ForumPost
        fields = [
            'id', 'author', 'author_name', 'author_initials',
            'title', 'preview', 'content', 'tags', 'tag_list',
            'upvotes', 'replies_count', 'is_answered', 'created_at', 'time_ago'
        ]
        read_only_fields = ('author', 'upvotes', 'replies_count')
    
    def get_author_initials(self, obj):
        name = obj.author.name or obj.author.email
        parts = name.split()
        return ''.join([p[0] for p in parts[:2]]).upper()
    
    def get_time_ago(self, obj):
        from django.utils.timesince import timesince
        return f"{timesince(obj.created_at)} ago"
    
    def get_tag_list(self, obj):
        return [t.strip() for t in obj.tags.split(',') if t.strip()]


class LeaderboardEntrySerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.name', read_only=True)
    user_initials = serializers.SerializerMethodField()
    is_current_user = serializers.SerializerMethodField()
    
    class Meta:
        model = LeaderboardEntry
        fields = [
            'id', 'user', 'user_name', 'user_initials',
            'scope', 'rank', 'xp', 'streak', 'badge',
            'is_current_user'
        ]
    
    def get_user_initials(self, obj):
        name = obj.user.name or obj.user.email
        parts = name.split()
        return ''.join([p[0] for p in parts[:2]]).upper()
    
    def get_is_current_user(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.user == request.user
        return False

