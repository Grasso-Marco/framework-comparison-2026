<?php

namespace App\EventListener;

use App\Dto\TaskInput;
use Psr\Log\LoggerInterface;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\Exception\MethodNotAllowedHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Validator\Exception\ValidationFailedException;

// Event listener: every error leaves the API in the same shape
// { message, errors: [{ field, message }] }
#[AsEventListener]
final class ApiExceptionListener
{
    public function __construct(private readonly LoggerInterface $logger)
    {
    }

    public function __invoke(ExceptionEvent $event): void
    {
        $exception = $event->getThrowable();
        $status = 500;
        $message = 'Internal server error';
        $errors = [];

        if ($exception instanceof HttpExceptionInterface) {
            $status = $exception->getStatusCode();
            $message = $exception->getMessage();

            if ($exception->getPrevious() instanceof ValidationFailedException) {
                $message = 'Validation failed';
                $errors = $this->fieldErrors($exception->getPrevious());
            } elseif ($exception instanceof BadRequestHttpException && str_contains($message, 'invalid "json" data')) {
                $message = 'Invalid JSON body';
            } elseif ($exception instanceof MethodNotAllowedHttpException
                || ($exception instanceof NotFoundHttpException && str_starts_with($message, 'No route found'))) {
                // Unknown routes and methods
                $status = 404;
                $message = 'Route not found';
            }
        } else {
            $this->logger->error($exception->getMessage(), ['exception' => $exception]);
        }

        $event->setResponse(new JsonResponse(['message' => $message, 'errors' => $errors], $status));
    }

    // One entry per invalid property (the first violation wins)
    private function fieldErrors(ValidationFailedException $exception): array
    {
        $errors = [];
        foreach ($exception->getViolations() as $violation) {
            $field = $violation->getPropertyPath();
            if (isset($errors[$field])) {
                continue;
            }
            // Violations without a constraint come from the serializer: the property has the wrong JSON type
            $text = $violation->getConstraint() === null
                ? (TaskInput::WRONG_TYPE[$field] ?? $violation->getMessage())
                : $violation->getMessage();
            $errors[$field] = ['field' => $field, 'message' => $text];
        }

        return array_values($errors);
    }
}
