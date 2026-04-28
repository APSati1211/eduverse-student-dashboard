from django.contrib import admin
from .models import NextUpItem, DailyStreak, SkillRadarEntry


@admin.register(NextUpItem)
class NextUpItemAdmin(admin.ModelAdmin):
    list_display = ['user', 'item_type', 'title', 'progress', 'order']
    list_filter = ['item_type']


@admin.register(DailyStreak)
class DailyStreakAdmin(admin.ModelAdmin):
    list_display = ['user', 'current_streak', 'best_streak']


@admin.register(SkillRadarEntry)
class SkillRadarEntryAdmin(admin.ModelAdmin):
    list_display = ['user', 'subject', 'score']

