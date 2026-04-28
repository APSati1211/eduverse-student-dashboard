from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    email = models.EmailField(unique=True)
    name = models.CharField(max_length=200, blank=True, default='')
    role = models.CharField(max_length=50, blank=True, default='student')
    avatar = models.CharField(max_length=10, blank=True, default='YO')
    institution = models.CharField(max_length=200, blank=True, default='EduVerse Academy')
    location = models.CharField(max_length=200, blank=True, default='San Francisco, CA')
    bio = models.TextField(blank=True, default='')
    joined_date = models.DateField(auto_now_add=True)
    xp = models.PositiveIntegerField(default=0)
    streak = models.PositiveIntegerField(default=0)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']
    
    def __str__(self):
        return self.email


class LearningPreference(models.Model):
    FORMAT_CHOICES = [
        ('video', 'Video'),
        ('text', 'Text'),
        ('mixed', 'Mixed'),
    ]
    SESSION_CHOICES = [
        ('short', 'Short (15-30 min)'),
        ('medium', 'Medium (30-60 min)'),
        ('long', 'Long (60+ min)'),
    ]
    DIFFICULTY_CHOICES = [
        ('beginner', 'Beginner Friendly'),
        ('adaptive', 'Adaptive'),
        ('challenging', 'Challenging'),
    ]
    THEME_CHOICES = [
        ('dark', 'Dark Mode'),
        ('light', 'Light Mode'),
        ('auto', 'Auto'),
    ]
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preferences')
    content_format = models.CharField(max_length=20, choices=FORMAT_CHOICES, default='mixed')
    session_length = models.CharField(max_length=20, choices=SESSION_CHOICES, default='medium')
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES, default='adaptive')
    theme = models.CharField(max_length=20, choices=THEME_CHOICES, default='dark')
    
    def __str__(self):
        return f"{self.user.email} Preferences"

