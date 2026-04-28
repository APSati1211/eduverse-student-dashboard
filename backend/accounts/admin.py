from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, LearningPreference


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ['email', 'username', 'first_name', 'last_name', 'xp', 'streak', 'is_staff']
    fieldsets = UserAdmin.fieldsets + (
        ('EduVerse', {'fields': ('avatar', 'institution', 'location', 'bio', 'xp', 'streak')}),
    )


@admin.register(LearningPreference)
class LearningPreferenceAdmin(admin.ModelAdmin):
    list_display = ['user', 'content_format', 'session_length', 'difficulty', 'theme']

