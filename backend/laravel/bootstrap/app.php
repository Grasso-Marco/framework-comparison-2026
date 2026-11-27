<?php

use App\Http\Errors;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull;
use Illuminate\Foundation\Http\Middleware\TrimStrings;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    // Routing: only routes/api.php, served under /api
    ->withRouting(api: __DIR__.'/../routes/api.php')
    ->withMiddleware(function (Middleware $middleware): void {
        // Middleware: Laravel trims every string and turns "" into null by default. The contract only trims
        // the title and keeps descriptions as they are, so TaskRequest does this itself.
        $middleware->remove([TrimStrings::class, ConvertEmptyStringsToNull::class]);
    })
    // Error handling: every exception leaves the API as { message, errors: [...] }
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(fn () => true);
        $exceptions->render(fn (Throwable $e, Request $request) => Errors::render($e));
    })->create();