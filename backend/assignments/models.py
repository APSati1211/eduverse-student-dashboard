from django.db import models
from django.conf import settings


class CodingProblem(models.Model):
    DIFFICULTY_CHOICES = [
        ('easy', 'Easy'),
        ('medium', 'Medium'),
        ('hard', 'Hard'),
    ]
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES, default='medium')
    starter_code = models.TextField(blank=True, default='')
    language = models.CharField(max_length=50, default='javascript')
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title


class TestCase(models.Model):
    problem = models.ForeignKey(CodingProblem, on_delete=models.CASCADE, related_name='test_cases')
    input_data = models.TextField()
    expected_output = models.TextField()
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']


class CodeRun(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('passed', 'Passed'),
        ('failed', 'Failed'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='code_runs')
    problem = models.ForeignKey(CodingProblem, on_delete=models.CASCADE, related_name='runs')
    code = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    output = models.TextField(blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)


class Assignment(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('submitted', 'Submitted'),
        ('graded', 'Graded'),
        ('overdue', 'Overdue'),
    ]
    
    TYPE_CHOICES = [
        ('essay', 'Essay'),
        ('pdf', 'PDF'),
        ('code', 'Code'),
    ]
    
    title = models.CharField(max_length=255)
    course = models.CharField(max_length=255, blank=True, default='')
    due_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    assignment_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='essay')
    max_file_size = models.CharField(max_length=20, default='10MB')
    allowed_formats = models.CharField(max_length=255, default='.pdf,.docx')
    description = models.TextField(blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title


class Submission(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='submissions')
    assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, related_name='submissions')
    file = models.FileField(upload_to='submissions/', blank=True, null=True)
    submitted_at = models.DateTimeField(auto_now_add=True)
    grade = models.CharField(max_length=10, blank=True, default='')
    feedback = models.TextField(blank=True, default='')
    
    class Meta:
        unique_together = ('user', 'assignment')

