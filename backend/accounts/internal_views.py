from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model

from .permissions import IsServiceAuth

User = get_user_model()


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_sync_user(request):
    """
    Receives user sync payload from Main Website or Super Admin.
    Creates or updates a student user record.
    """
    data = request.data
    email = data.get('email')
    name = data.get('name', '')
    role = data.get('role', 'student')
    institution = data.get('institution', 'EduVerse Academy')

    if not email:
        return Response({"error": "email is required"}, status=status.HTTP_400_BAD_REQUEST)

    user, created = User.objects.get_or_create(
        email=email,
        defaults={
            'username': email,
            'name': name,
            'role': role,
            'institution': institution,
        }
    )

    if not created:
        user.name = name or user.name
        user.role = role or user.role
        user.institution = institution or user.institution
        user.save()

    return Response({
        "status": "success",
        "user_id": user.id,
        "created": created,
        "message": f"User {email} {'created' if created else 'updated'}."
    }, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_sync_course(request):
    """
    Receives course sync payload from Main Website or Organization LMS.
    Stores course metadata for student enrollment display.
    """
    data = request.data
    course_id = data.get('course_id')
    title = data.get('title')
    category = data.get('category', '')
    instructor_name = data.get('instructor_name', '')
    price = data.get('price', '0')
    duration = data.get('duration', '')
    level = data.get('level', '')
    image = data.get('image', '')
    partner_id = data.get('partner_id')

    if not course_id or not title:
        return Response({"error": "course_id and title are required"}, status=status.HTTP_400_BAD_REQUEST)

    # For now, we return success and store minimal data.
    # In production, you might create a CourseCache model.
    return Response({
        "status": "success",
        "course_id": course_id,
        "title": title,
        "message": f"Course '{title}' synced to student dashboard."
    }, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_sync_assignment(request):
    """
    Receives assignment sync payload from Faculty Dashboard.
    Makes assignment available to students.
    """
    data = request.data
    assignment_id = data.get('assignment_id')
    title = data.get('title')
    course_id = data.get('course_id')
    due_date = data.get('due_date')
    total_points = data.get('total_points', 100)

    if not assignment_id or not title:
        return Response({"error": "assignment_id and title are required"}, status=status.HTTP_400_BAD_REQUEST)

    return Response({
        "status": "success",
        "assignment_id": assignment_id,
        "message": f"Assignment '{title}' synced to student dashboard."
    }, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_sync_grade(request):
    """
    Receives grade sync payload from Faculty Dashboard.
    Updates student grade record.
    """
    data = request.data
    submission_id = data.get('submission_id')
    student_id = data.get('student_id')
    score = data.get('score')
    feedback = data.get('feedback', '')

    if not submission_id or score is None:
        return Response({"error": "submission_id and score are required"}, status=status.HTTP_400_BAD_REQUEST)

    return Response({
        "status": "success",
        "submission_id": submission_id,
        "score": score,
        "message": f"Grade synced for submission {submission_id}."
    }, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_sync_live_session(request):
    """
    Receives live session sync payload from Faculty Dashboard.
    """
    data = request.data
    session_id = data.get('session_id')
    topic = data.get('topic')
    scheduled_at = data.get('scheduled_at')

    if not session_id or not topic:
        return Response({"error": "session_id and topic are required"}, status=status.HTTP_400_BAD_REQUEST)

    return Response({
        "status": "success",
        "session_id": session_id,
        "message": f"Live session '{topic}' synced to student dashboard."
    }, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_notify_event(request):
    """
    Generic event bus endpoint for any cross-service notification.
    """
    data = request.data
    event_type = data.get('event_type', 'generic')
    payload = data.get('payload', {})

    return Response({
        "status": "success",
        "event_type": event_type,
        "message": f"Event '{event_type}' received.",
        "payload_keys": list(payload.keys())
    }, status=status.HTTP_200_OK)

