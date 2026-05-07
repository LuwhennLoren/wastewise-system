from rest_framework.permissions import BasePermission

class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.userprofile.role == "admin"
        )

class IsEncoder(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.userprofile.role == "encoder"
        )