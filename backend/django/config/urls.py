from django.http import HttpResponse
from django.urls import include, path
from drf_spectacular.views import SpectacularJSONAPIView
from rest_framework.routers import SimpleRouter

from tasks.views import TaskViewSet

# Routing: the router turns the viewset into /api/tasks and /api/tasks/<id>
router = SimpleRouter(trailing_slash=False)
router.register("tasks", TaskViewSet, basename="task")

# Scalar renders the OpenAPI document that drf-spectacular generates
SCALAR_PAGE = """<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tasks API (Django)</title>
</head>
<body>
  <script id="api-reference" data-url="/docs/openapi.json"></script>
  <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
</body>
</html>
"""


def docs(request):
    return HttpResponse(SCALAR_PAGE)


urlpatterns = [
    path("api/", include(router.urls)),
    path("docs/openapi.json", SpectacularJSONAPIView.as_view()),
    path("docs", docs),
]

# Unknown routes and unhandled errors outside of the API views use the same error body
handler404 = "tasks.errors.not_found"
handler500 = "tasks.errors.server_error"