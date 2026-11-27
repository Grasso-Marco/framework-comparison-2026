<?php

namespace App\Http;

// Describes the error body of the API in the OpenAPI document (see Errors for the real one)
class ErrorBody
{
    public string $message;

    /** @var array<array{field: string, message: string}> */
    public array $errors;
}