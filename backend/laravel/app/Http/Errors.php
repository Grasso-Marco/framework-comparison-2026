<?php

namespace App\Http;

use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\Exception\MethodNotAllowedHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Throwable;

// Turns an exception into the error body of the API: { message, errors: [{ field, message }] }
class Errors
{
    public static function render(Throwable $e): JsonResponse
    {
        if ($e instanceof ValidationException) {
            // One entry per invalid field (the first message wins)
            $errors = [];
            foreach ($e->errors() as $field => $messages) {
                $errors[] = ['field' => $field, 'message' => $messages[0]];
            }

            return self::body('Validation failed', 422, $errors);
        }

        if ($e instanceof BadRequestHttpException || ($e instanceof NotFoundHttpException && $e->getMessage() === 'Task not found')) {
            return self::body($e->getMessage(), $e->getStatusCode());
        }

        // Unknown routes and methods
        if ($e instanceof NotFoundHttpException || $e instanceof MethodNotAllowedHttpException) {
            return self::body('Route not found', 404);
        }

        if ($e instanceof HttpExceptionInterface) {
            return self::body($e->getMessage() ?: 'Request failed', $e->getStatusCode());
        }

        return self::body('Internal server error', 500);
    }

    private static function body(string $message, int $status, array $errors = []): JsonResponse
    {
        return response()->json(['message' => $message, 'errors' => $errors], $status);
    }
}