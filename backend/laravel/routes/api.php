<?php

use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

// Routing: explicit routes (an apiResource would also add PATCH, but PUT replaces the whole task).
Route::get('/tasks', [TaskController::class, 'index']);
Route::post('/tasks', [TaskController::class, 'store']);
Route::get('/tasks/{id}', [TaskController::class, 'show']);
Route::put('/tasks/{id}', [TaskController::class, 'update']);
Route::delete('/tasks/{id}', [TaskController::class, 'destroy']);