from datetime import UTC, datetime
from typing import Annotated

from fastapi import APIRouter, Depends, Path
from sqlalchemy import select
from sqlalchemy.orm import Session
from starlette.exceptions import HTTPException

from app.database import get_db
from app.errors import ErrorBody
from app.models import Task
from app.schemas import TaskInput, TaskOutput

# Routing: a router with a common prefix, included in main.py
router = APIRouter(prefix="/api/tasks", tags=["tasks"])

# Dependency injection: a database session, created per request by get_db
Db = Annotated[Session, Depends(get_db)]

# A non-numeric, negative or oversized id is a malformed request (400, see errors.py)
TaskId = Annotated[int, Path(ge=0, le=2**63 - 1)]

# Documents the error responses in the OpenAPI spec
bad_request = {400: {"model": ErrorBody, "description": "Malformed request"}}
not_found = {404: {"model": ErrorBody, "description": "Task not found"}}
invalid = {422: {"model": ErrorBody, "description": "Validation failed"}}


def find_task(db: Session, id: int) -> Task:
    task = db.get(Task, id)
    if task is None:
        raise HTTPException(404, "Task not found")
    return task


# date_created is set here, never by the client. Format: 2026-11-27T09:30:00Z
def now_utc() -> str:
    return datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")


@router.get("", response_model=list[TaskOutput], summary="List all tasks")
def list_tasks(db: Db):
    return db.scalars(select(Task).order_by(Task.id)).all()


@router.get("/{id}", response_model=TaskOutput, summary="Get one task", responses={**bad_request, **not_found})
def get_task(id: TaskId, db: Db):
    return find_task(db, id)


@router.post(
    "",
    response_model=TaskOutput,
    status_code=201,
    summary="Create a task",
    responses={**bad_request, **invalid},
)
def create_task(body: TaskInput, db: Db):
    # model_dump() yields the snake_case names, which are the ORM attribute names
    task = Task(**body.model_dump(), date_created=now_utc())
    db.add(task)
    db.commit()
    return task


@router.put(
    "/{id}",
    response_model=TaskOutput,
    summary="Update a task (replaces all editable fields)",
    responses={**bad_request, **not_found, **invalid},
)
def update_task(id: TaskId, body: TaskInput, db: Db):
    task = find_task(db, id)
    for name, value in body.model_dump().items():
        setattr(task, name, value)
    db.commit()
    return task


@router.delete("/{id}", status_code=204, summary="Delete a task", responses={**bad_request, **not_found})
def delete_task(id: TaskId, db: Db):
    db.delete(find_task(db, id))
    db.commit()
