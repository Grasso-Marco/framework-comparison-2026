from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

# Nothing is signed or encrypted (no sessions, no auth), so this key protects nothing
SECRET_KEY = "dev-only-not-a-secret"

# DEBUG is off on purpose: with it on, unknown routes and server errors answer with HTML debug pages
# instead of the JSON error body of the API.
DEBUG = False
ALLOWED_HOSTS = ["localhost", "127.0.0.1", "[::1]"]

# Only what the API needs: no admin, auth, sessions or migrations
INSTALLED_APPS = [
    "corsheaders",
    "rest_framework",
    "drf_spectacular",
    "tasks",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
]

ROOT_URLCONF = "config.urls"
APPEND_SLASH = False
USE_TZ = True

# The shared SQLite file. mode=rw: SQLite fails instead of creating a missing file
# (the file is created by database/seed.sh, never by Django).
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR.joinpath("..", "..", "database", "tasks.db").resolve().as_uri() + "?mode=rw",
        # The date columns are declared as date/datetime, but the API uses their ISO text as it is,
        # so the sqlite3 module must not convert them into Python objects
        "OPTIONS": {"detect_types": 0},
    }
}

# CORS: exactly http://localhost:3001 to http://localhost:3004 may call the API
CORS_ALLOWED_ORIGINS = [f"http://localhost:300{n}" for n in range(1, 5)]
CORS_ALLOW_METHODS = ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
CORS_ALLOW_HEADERS = ["content-type"]

REST_FRAMEWORK = {
    "DEFAULT_RENDERER_CLASSES": ["rest_framework.renderers.JSONRenderer"],
    "DEFAULT_PARSER_CLASSES": ["rest_framework.parsers.JSONParser"],
    # No authentication in this project
    "DEFAULT_AUTHENTICATION_CLASSES": [],
    "DEFAULT_PERMISSION_CLASSES": [],
    "UNAUTHENTICATED_USER": None,
    # Every error leaves the API as { message, errors: [...] }
    "EXCEPTION_HANDLER": "tasks.errors.api_exception_handler",
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
}

SPECTACULAR_SETTINGS = {
    "TITLE": "Tasks API (Django)",
    "VERSION": "1.0.0",
    "SERVE_INCLUDE_SCHEMA": False,
    "COMPONENT_SPLIT_REQUEST": True,
}

# Log only startup (printed by runserver itself) and errors, not every request
LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "handlers": {"console": {"class": "logging.StreamHandler", "level": "ERROR"}},
    "root": {"handlers": ["console"], "level": "ERROR"},
    "loggers": {"django.server": {"level": "ERROR"}},
}