import requests
from django.conf import settings
import logging

logger = logging.getLogger(__name__)


class ServiceBroker:
    """
    Handles communication from the Student Dashboard
    to other microservices in the EduVerse ecosystem.
    """

    @staticmethod
    def _send_event(service_name, endpoint, payload, method='POST'):
        base_url = settings.MICROSERVICES.get(service_name)
        if not base_url:
            logger.error(f"Service URL for {service_name} not found.")
            return False

        url = f"{base_url}/{endpoint}"
        try:
            headers = {
                'Content-Type': 'application/json',
                'X-Service-Auth': 'superadmin-secret'
            }
            if method.upper() == 'POST':
                response = requests.post(url, json=payload, headers=headers, timeout=5)
            elif method.upper() == 'GET':
                response = requests.get(url, params=payload, headers=headers, timeout=5)
            else:
                response = requests.request(method, url, json=payload, headers=headers, timeout=5)
            response.raise_for_status()
            return True
        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to communicate with {service_name} at {url}: {e}")
            return False

    @classmethod
    def notify_org_of_progress(cls, user_id, course_id, progress_percent):
        """Notifies Organization LMS of student progress update."""
        payload = {
            "student_id": user_id,
            "course_id": course_id,
            "progress_percent": progress_percent,
        }
        return cls._send_event('ORGANIZATION_LMS', 'sync-student-progress/', payload)

    @classmethod
    def notify_faculty_of_submission(cls, submission_data):
        """Notifies Faculty Dashboard of a new assignment submission."""
        payload = {
            "submission_id": submission_data.get("id"),
            "student_id": submission_data.get("student_id"),
            "student_name": submission_data.get("student_name"),
            "assignment_id": submission_data.get("assignment_id"),
            "assignment_title": submission_data.get("assignment_title"),
            "submitted_at": submission_data.get("submitted_at"),
            "status": submission_data.get("status", "pending"),
        }
        return cls._send_event('FACULTY', 'notify-submission/', payload)

    @classmethod
    def notify_faculty_of_enrollment(cls, student_id, course_id, faculty_id):
        """Notifies Faculty Dashboard that a student enrolled in their course."""
        payload = {
            "student_id": student_id,
            "course_id": course_id,
            "faculty_id": faculty_id,
            "event": "enrollment",
        }
        return cls._send_event('FACULTY', 'notify-enrollment/', payload)

    @classmethod
    def notify_main_website_of_verification(cls, user_id, email):
        """Notifies Main Website that a student completed verification."""
        payload = {
            "user_id": user_id,
            "email": email,
            "is_verified": True,
        }
        return cls._send_event('WEBSITE', 'sync-user-verification/', payload)

    @classmethod
    def sync_wallet_transaction_to_org(cls, transaction_data):
        """Notifies Organization LMS of wallet/credential activity."""
        payload = {
            "user_id": transaction_data.get("user_id"),
            "transaction_type": transaction_data.get("type"),
            "amount": transaction_data.get("amount"),
            "description": transaction_data.get("description"),
        }
        return cls._send_event('ORGANIZATION_LMS', 'sync-wallet-transaction/', payload)

