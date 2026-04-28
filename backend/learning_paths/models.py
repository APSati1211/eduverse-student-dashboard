from django.db import models
from django.conf import settings


class SkillNode(models.Model):
    STATUS_CHOICES = [
        ('mastered', 'Mastered'),
        ('unlocked', 'Unlocked'),
        ('locked', 'Locked'),
    ]
    
    node_id = models.CharField(max_length=50, unique=True, default='')
    label = models.CharField(max_length=255)
    position_x = models.FloatField(default=0)
    position_y = models.FloatField(default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='locked')
    mastery = models.PositiveIntegerField(default=0)
    category = models.CharField(max_length=100, blank=True, default='')
    description = models.TextField(blank=True, default='')
    
    def __str__(self):
        return self.label


class SkillEdge(models.Model):
    source = models.ForeignKey(SkillNode, on_delete=models.CASCADE, related_name='outgoing_edges')
    target = models.ForeignKey(SkillNode, on_delete=models.CASCADE, related_name='incoming_edges')
    animated = models.BooleanField(default=False)
    
    def __str__(self):
        return f"{self.source.label} -> {self.target.label}"


class UserNodeProgress(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='node_progress')
    node = models.ForeignKey(SkillNode, on_delete=models.CASCADE, related_name='user_progress')
    status = models.CharField(max_length=20, choices=SkillNode.STATUS_CHOICES, default='locked')
    mastery = models.PositiveIntegerField(default=0)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        unique_together = ('user', 'node')
