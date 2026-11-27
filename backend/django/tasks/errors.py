import logging

from django.http import JsonResponse
from rest_framework.exceptions import APIException, MethodNotAllowed, ParseError, ValidationError
from rest_framework.response import Response

logger = logging.getLogger(__name__)


class InvalidTaskId(APIException):
    status_code = 400
    default_detail = "Invalid task id"


def error_body(message, errors=()):
    return {"message": message, "errors": list(errors)}


# Error handling: DRF calls this for every exception raised inside an API view
def api_exception_handler(exc, context):
    if isinstance(exc, ValidationError):
        errors = [{"field": field, "message": str(messages[0])} for field, messages in exc.detail.items()]
        return Response(error_body("Validation failed", errors), status=422)
    if isinstance(exc, ParseError):
        return Response(error_body("Invalid JSON body"), status=400)
    if isinstance(exc, MethodNotAllowed):
        return Response(error_body("Route not found"), status=404)
    if isinstance(exc, APIException):
        return Response(error_body(str(exc.detail)), status=exc.status_code)

    logger.error("Unhandled error", exc_info=exc)
    return Response(error_body("Internal server error"), status=500)


def not_found(request, exception):
    return JsonResponse(error_body("Route not found"), status=404)


def server_error(request):
    return JsonResponse(error_body("Internal server error"), status=500)