from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from starlette.exceptions import HTTPException

from app.schemas import MISSING_MESSAGES


class FieldError(BaseModel):
    field: str
    message: str


class ErrorBody(BaseModel):
    message: str
    errors: list[FieldError]


def error_response(status_code: int, message: str, errors: list[dict] | None = None) -> JSONResponse:
    return JSONResponse({"message": message, "errors": errors or []}, status_code=status_code)


# Every error leaves the API in the same shape: { message, errors: [{ field, message }] }
def register_error_handlers(app: FastAPI) -> None:
    @app.exception_handler(RequestValidationError)
    async def validation_error(request: Request, exc: RequestValidationError) -> JSONResponse:
        problems = exc.errors()

        # Invalid JSON and a non-numeric id are malformed requests (400),
        # invalid body fields are validation errors (422)
        if any(problem["type"] == "json_invalid" for problem in problems):
            return error_response(400, "Invalid JSON body")
        if any(problem["loc"][0] != "body" for problem in problems):
            return error_response(400, "Invalid task id")

        errors = []
        for problem in problems:
            field = ".".join(str(part) for part in problem["loc"][1:])
            message = MISSING_MESSAGES.get(field) if problem["type"] == "missing" else None
            errors.append({"field": field, "message": message or problem["msg"]})
        return error_response(422, "Validation failed", errors)

    @app.exception_handler(HTTPException)
    async def http_error(request: Request, exc: HTTPException) -> JSONResponse:
        message = "Route not found" if exc.status_code == 404 and exc.detail == "Not Found" else exc.detail
        return error_response(exc.status_code, message)

    @app.exception_handler(Exception)
    async def server_error(request: Request, exc: Exception) -> JSONResponse:
        return error_response(500, "Internal server error")
