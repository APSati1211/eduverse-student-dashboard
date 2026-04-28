from django.db import models
from django.conf import settings


class NextUpItem(models.Model):
    TYPE_CHOICES = [
        ('challenge', 'Challenge'),
        ('review', 'Review'),
        ('lab', 'Lab'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='next_up_items')
    item_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='challenge')
    title = models.CharField(max_length=255)
    subtitle = models.CharField(max_length=255, blank=True, default='')
    icon_name = models.CharField(max_length=50, default='Target')
    icon_color = models.CharField(max_length=50, default='text-eduverse-primary')
    icon_bg = models.CharField(max_length=50, default='bg-eduverse-primary/10')
    badge = models.CharField(max_length=50, default='The Challenge')
    badge_variant = models.CharField(max_length=50, default='primary')
    action_text = models.CharField(max_length=50, default='Start Learning')
    progress = models.PositiveIntegerField(default=0)
    estimated_time = models.CharField(max_length=50, default='45 min')
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return f"{self.user.email} - {self.title}"


class DailyStreak(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='daily_streak')
    current_streak = models.PositiveIntegerField(default=0)
    best_streak = models.PositiveIntegerField(default=0)
    week_data = models.JSONField(default=list)  # [true, true, false, ...]
    
    def __str__(self):
        return f"{self.user.email} - {self.current_streak} days"


class SkillRadarEntry(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='skill_radar')
    subject = models.CharField(max_length=100)
    score = models.PositiveIntegerField(default=0)
    full_mark = models.PositiveIntegerField(default=100)
    
    class Meta:
        unique_together = ('user', 'subject')
    
    def __str__(self):
        return f"{self.user.email} - {self.subject}: {self.score}"

