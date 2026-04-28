from django.contrib import admin
from .models import SkillNode, SkillEdge, UserNodeProgress


@admin.register(SkillNode)
class SkillNodeAdmin(admin.ModelAdmin):
    list_display = ['label', 'status', 'mastery', 'category']
    list_filter = ['status', 'category']
    search_fields = ['label']


@admin.register(SkillEdge)
class SkillEdgeAdmin(admin.ModelAdmin):
    list_display = ['source', 'target', 'animated']


@admin.register(UserNodeProgress)
class UserNodeProgressAdmin(admin.ModelAdmin):
    list_display = ['user', 'node', 'status', 'mastery']
    list_filter = ['status']

