import re
from datetime import date

from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema_field
from rest_framework import serializers
from rest_framework.fields import empty

from .models import Task


def choice_messages(text):
    return {key: text for key in ("required", "null", "blank", "invalid_choice", "invalid")}


class StrictCharField(serializers.CharField):
    """Accepts only real strings (a plain CharField would turn 5 into "5")."""

    def to_internal_value(self, data):
        if not isinstance(data, str):
            self.fail("invalid")
        return super().to_internal_value(data)


class OptionalTextField(StrictCharField):
    """Optional text: a missing, null or blank value becomes None. The text is not trimmed."""

    def __init__(self, **kwargs):
        super().__init__(required=False, default=None, allow_null=True, allow_blank=True, trim_whitespace=False, **kwargs)

    def run_validation(self, data=empty):
        value = super().run_validation(data)
        return value if value and value.strip() else None


@extend_schema_field(OpenApiTypes.DATE)
class DueDateField(OptionalTextField):
    """Optional date as YYYY-MM-DD text."""

    def run_validation(self, data=empty):
        value = super().run_validation(data)
        if value is None:
            return None
        value = value.strip()
        try:
            if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", value):
                raise ValueError
            date.fromisoformat(value)
        except ValueError:
            self.fail("invalid")
        return value


# Serializer = request validation and JSON output in one place. The field names are the camelCase
# JSON names, `source` points to the snake_case model attribute. The messages are part of the API contract.
class TaskSerializer(serializers.ModelSerializer):
    title = StrictCharField(
        max_length=120,
        error_messages={
            "required": "Title is required",
            "null": "Title is required",
            "blank": "Title is required",
            "invalid": "Title is required",
            "max_length": "Title must be at most 120 characters",
        },
    )
    descriptionShort = OptionalTextField(
        source="description_short",
        max_length=255,
        error_messages={
            "invalid": "Short description must be a string",
            "max_length": "Short description must be at most 255 characters",
        },
    )
    descriptionLong = OptionalTextField(
        source="description_long",
        max_length=5000,
        error_messages={
            "invalid": "Long description must be a string",
            "max_length": "Long description must be at most 5000 characters",
        },
    )
    # Optional (default "new"), but an explicit null is rejected
    status = serializers.ChoiceField(
        choices=["new", "doing", "done"],
        required=False,
        default="new",
        error_messages=choice_messages("Status must be one of: new, doing, done"),
    )
    priority = serializers.ChoiceField(
        choices=["low", "medium", "high"],
        error_messages=choice_messages("Priority must be one of: low, medium, high"),
    )
    # Read-only fields: a value sent by the client is ignored
    dateCreated = serializers.CharField(source="date_created", read_only=True)
    dueDate = DueDateField(source="due_date", error_messages={"invalid": "Due date must be a valid date (YYYY-MM-DD)"})

    class Meta:
        model = Task
        fields = ["id", "title", "descriptionShort", "descriptionLong", "status", "priority", "dateCreated", "dueDate"]

    def to_internal_value(self, data):
        # A body that is not a JSON object is treated like an empty one: the required fields are reported
        return super().to_internal_value(data if isinstance(data, dict) else {})


# Only used to describe the error body in the OpenAPI document
class FieldErrorSerializer(serializers.Serializer):
    field = serializers.CharField()
    message = serializers.CharField()


class ErrorSerializer(serializers.Serializer):
    message = serializers.CharField()
    errors = FieldErrorSerializer(many=True)