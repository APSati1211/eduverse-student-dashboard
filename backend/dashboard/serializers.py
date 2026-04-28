from rest_framework import serializers
from .models import NextUpItem, DailyStreak, SkillRadarEntry


class NextUpItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = NextUpItem
        fields = '__all__'
        read_only_fields = ('user',)


class DailyStreakSerializer(serializers.ModelSerializer):
    class Meta:
        model = DailyStreak
        fields = '__all__'
        read_only_fields = ('user',)


class SkillRadarEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = SkillRadarEntry
        fields = '__all__'
        read_only_fields = ('user',)

