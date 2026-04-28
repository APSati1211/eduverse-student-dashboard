from rest_framework import serializers
from .models import CodingProblem, TestCase, CodeRun, Assignment, Submission


class TestCaseSerializer(serializers.ModelSerializer):
    class Meta:
        model = TestCase
        fields = '__all__'


class CodingProblemSerializer(serializers.ModelSerializer):
    test_cases = TestCaseSerializer(many=True, read_only=True)
    
    class Meta:
        model = CodingProblem
        fields = '__all__'


class CodeRunSerializer(serializers.ModelSerializer):
    class Meta:
        model = CodeRun
        fields = '__all__'
        read_only_fields = ('user', 'status', 'output', 'created_at')


class AssignmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Assignment
        fields = '__all__'


class SubmissionSerializer(serializers.ModelSerializer):
    assignment = AssignmentSerializer(read_only=True)
    
    class Meta:
        model = Submission
        fields = '__all__'
        read_only_fields = ('user', 'submitted_at', 'grade', 'feedback')

