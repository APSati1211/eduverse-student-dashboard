from rest_framework import serializers
from .models import SkillNode, SkillEdge, UserNodeProgress


class SkillNodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = SkillNode
        fields = '__all__'


class SkillEdgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = SkillEdge
        fields = '__all__'


class UserNodeProgressSerializer(serializers.ModelSerializer):
    node = SkillNodeSerializer(read_only=True)
    
    class Meta:
        model = UserNodeProgress
        fields = '__all__'
        read_only_fields = ('user',)


class SkillTreeSerializer(serializers.Serializer):
    nodes = SkillNodeSerializer(many=True)
    edges = SkillEdgeSerializer(many=True)
    user_progress = UserNodeProgressSerializer(many=True)

