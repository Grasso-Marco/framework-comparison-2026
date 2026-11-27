import re
from datetime import UTC, datetime

from drf_spectacular.utils import extend_schema, extend_schema_view
from rest_framework import mixins, viewsets
from rest_framework.exceptions import NotFound

from .errors import InvalidTaskId
from .models import Task
from .serializers import ErrorSerializer, TaskSerializer

BAD_REQUEST = {400: ErrorSerializer}
NOT_FOUND = {400: ErrorSerializer, 404: ErrorSerializer}


# A ViewSet groups the five endpoints; the mixins provide list, create, retrieve, update and destroy.
# Dependency injection is not needed here: Django's ORM is a module-level API (Task.objects).
@extend_schema_view(
    list=extend_schema(summary="List all tasks"),
    create=extend_schema(
        summary="Create a task",
        responses={201: TaskSerializer, 400: ErrorSerializer, 422: ErrorSerializer},
    ),
    retrieve=extend_schema(summary="Get one task", responses={200: TaskSerializer, **NOT_FOUND}),
    update=extend_schema(
        summary="Replace a task",
        responses={200: TaskSerializer, **NOT_FOUND, 422: ErrorSerializer},
    ),
    destroy=extend_schema(summary="Delete a task", responses={204: None, **NOT_FOUND}),
)
class TaskViewSet(
    mixins.ListModelMixin,
    mixins.CreateModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    queryset = Task.objects.order_by("id")
    serializer_class = TaskSerializer
    http_method_names = ["get", "post", "put", "delete", "options"]  # no PATCH: PUT replaces the whole task

    # Anything that is not a plain non-negative integer that fits into SQLite is a malformed request (400)
    def get_object(self):
        pk = self.kwargs["pk"]
        if not re.fullmatch(r"[0-9]+", pk) or int(pk) > 2**63 - 1:
            raise InvalidTaskId
        try:
            return Task.objects.get(pk=int(pk))
        except Task.DoesNotExist:
            raise NotFound("Task not found")

    # date_created is set here, never by the client. Format: 2026-11-27T09:30:00Z
    def perform_create(self, serializer):
        serializer.save(date_created=datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ"))