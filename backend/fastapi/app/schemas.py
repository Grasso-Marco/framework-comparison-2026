from datetime import date
from typing import Any, Literal, get_args

from pydantic import BaseModel, ConfigDict, field_validator
from pydantic.alias_generators import to_camel
from pydantic_core import PydanticCustomError

Status = Literal["new", "doing", "done"]
Priority = Literal["low", "medium", "high"]

STATUS_MESSAGE = "Status must be one of: new, doing, done"
PRIORITY_MESSAGE = "Priority must be one of: low, medium, high"

# Message for a missing required field (Pydantic's own text is "Field required")
MISSING_MESSAGES = {"title": "Title is required", "priority": PRIORITY_MESSAGE}


def invalid(message: str) -> PydanticCustomError:
    return PydanticCustomError("invalid", message)


# Validation: Pydantic models are the single source for runtime validation,
# types and the OpenAPI document. The alias generator maps the Python names
# (description_short) to the camelCase JSON names (descriptionShort).
class TaskInput(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel)

    title: str
    description_short: str | None = None
    description_long: str | None = None
    status: Status = "new"
    priority: Priority
    due_date: str | None = None

    @field_validator("title", mode="before")
    @classmethod
    def check_title(cls, value: Any) -> str:
        if not isinstance(value, str) or not value.strip():
            raise invalid("Title is required")
        value = value.strip()
        if len(value) > 120:
            raise invalid("Title must be at most 120 characters")
        return value

    @field_validator("description_short", mode="before")
    @classmethod
    def check_description_short(cls, value: Any) -> str | None:
        return optional_text(value, "Short description", 255)

    @field_validator("description_long", mode="before")
    @classmethod
    def check_description_long(cls, value: Any) -> str | None:
        return optional_text(value, "Long description", 5000)

    @field_validator("status", mode="before")
    @classmethod
    def check_status(cls, value: Any) -> Any:
        if value not in get_args(Status):
            raise invalid(STATUS_MESSAGE)
        return value

    @field_validator("priority", mode="before")
    @classmethod
    def check_priority(cls, value: Any) -> Any:
        if value not in get_args(Priority):
            raise invalid(PRIORITY_MESSAGE)
        return value

    @field_validator("due_date", mode="before")
    @classmethod
    def check_due_date(cls, value: Any) -> str | None:
        message = "Due date must be a valid date (YYYY-MM-DD)"
        if value is None:
            return None
        if not isinstance(value, str):
            raise invalid(message)
        if not value.strip():
            return None
        try:
            # fromisoformat also accepts other layouts (such as 20261231), so check the shape too
            if len(value) != 10 or value[4] != "-" or value[7] != "-":
                raise ValueError
            date.fromisoformat(value)
        except ValueError:
            raise invalid(message) from None
        return value


# Blank optional strings become None (NULL in the database)
def optional_text(value: Any, label: str, max_length: int) -> str | None:
    if value is None:
        return None
    if not isinstance(value, str):
        raise invalid(f"{label} must be a string")
    if len(value) > max_length:
        raise invalid(f"{label} must be at most {max_length} characters")
    return value if value.strip() else None


class TaskOutput(BaseModel):
    # from_attributes: build it straight from the SQLAlchemy object
    model_config = ConfigDict(alias_generator=to_camel, from_attributes=True, validate_by_name=True)

    id: int
    title: str
    description_short: str | None
    description_long: str | None
    status: Status
    priority: Priority
    date_created: str
    due_date: str | None
