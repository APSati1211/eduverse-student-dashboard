from rest_framework.permissions import BasePermission


class IsServiceAuth(BasePermission):
    """
    Allows access only to other microservices
    verifying the X-Service-Auth header.
    """
    def has_permission(self, request, view):
        secret = request.headers.get('X-Service-Auth')
        return secret == 'superadmin-secret'

