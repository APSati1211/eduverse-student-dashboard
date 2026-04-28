from django.contrib import admin
from .models import CodingProblem, TestCase, CodeRun, Assignment, Submission


@admin.register(CodingProblem)
class CodingProblemAdmin(admin.ModelAdmin):
    list_display = ['title', 'difficulty', 'language', 'created_at']
    list_filter = ['difficulty', 'language']


@admin.register(TestCase)
class TestCaseAdmin(admin.ModelAdmin):
    list_display = ['problem', 'order']


@admin.register(CodeRun)
class CodeRunAdmin(admin.ModelAdmin):
    list_display = ['user', 'problem', 'status', 'created_at']
    list_filter = ['status']


@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):
    list_display = ['title', 'course', 'due_date', 'status', 'assignment_type']
    list_filter = ['status', 'assignment_type']


@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display = ['user', 'assignment', 'submitted_at', 'grade']

