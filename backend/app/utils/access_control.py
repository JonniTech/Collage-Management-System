from typing import Type, TypeVar
from tortoise import models, queryset
from app.models.user import User
from app.models.role import UserRole
from fastapi import HTTPException, status

T = TypeVar("T", bound=models.Model)

class AccessControl:
    @staticmethod
    def scope_queryset(model: Type[T], user: User) -> queryset.QuerySet[T]:
        """
        Scopes a Tortoise ORM queryset based on the user's role and identity.
        """
        if user.is_superuser or user.role == UserRole.ADMIN:
            return model.all()

        # Faculty: usually see their own courses, or students in those courses
        if user.role == UserRole.TEACHER:
            if model.__name__ == "Course":
                return model.filter(teacher=user)
            if model.__name__ == "Attendance":
                return model.filter(course__teacher=user)
            if model.__name__ == "Grade":
                return model.filter(course__teacher=user)
            if model.__name__ == "User":
                # Teacher can see students enrolled in their courses
                return model.filter(enrollments__course__teacher=user).distinct()
            return model.all() # Or restrict further for other models

        # Student: see their own records
        if user.role == UserRole.STUDENT:
            if model.__name__ == "User":
                return model.filter(id=user.id)
            if model.__name__ == "Attendance":
                return model.filter(student=user)
            if model.__name__ == "Grade":
                return model.filter(student=user, is_published=True)
            if model.__name__ == "Course":
                return model.filter(students=user)
            return model.none()

        # Parent: see their children's records (Requires child link, assuming many-to-many or a field)
        # For simplicity, if we add 'students' to Parent in the future:
        if user.role == UserRole.PARENT:
            # Placeholder: parents see records of students they are linked to
            # This would require a 'children' relationship on User model for parents
            return model.none()

        return model.none()

    @staticmethod
    def verify_ownership(resource_user_id: str, current_user: User):
        if current_user.is_superuser or current_user.role == UserRole.ADMIN:
            return
        if str(resource_user_id) != str(current_user.id):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You do not have permission to access this resource",
            )
