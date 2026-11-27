<?php

namespace App\Http\Controllers;

use App\Http\ErrorBody;
use App\Http\Requests\TaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use Dedoc\Scramble\Attributes\Response as ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

// The attributes only describe the error responses in the OpenAPI document
class TaskController extends Controller
{
    /** List all tasks (ordered by id) */
    public function index(): AnonymousResourceCollection
    {
        return TaskResource::collection(Task::orderBy('id')->get());
    }

    /** Get one task */
    #[ApiResponse(400, 'Invalid task id', type: ErrorBody::class)]
    #[ApiResponse(404, 'Task not found', type: ErrorBody::class)]
    public function show(string $id): TaskResource
    {
        return new TaskResource($this->findTask($id));
    }

    /**
     * Create a task
     *
     * The request is validated by TaskRequest before this method runs.
     */
    #[ApiResponse(400, 'Invalid JSON body', type: ErrorBody::class)]
    #[ApiResponse(422, 'Validation failed', type: ErrorBody::class)]
    public function store(TaskRequest $request): JsonResponse
    {
        $task = new Task($request->taskAttributes());
        // date_created is set here, never by the client. Format: 2026-11-27T09:30:00Z
        $task->date_created = now('UTC')->format('Y-m-d\TH:i:s\Z');
        $task->save();

        return (new TaskResource($task))->response()->setStatusCode(201);
    }

    /** Replace a task (all editable fields) */
    #[ApiResponse(400, 'Invalid task id or JSON body', type: ErrorBody::class)]
    #[ApiResponse(404, 'Task not found', type: ErrorBody::class)]
    #[ApiResponse(422, 'Validation failed', type: ErrorBody::class)]
    public function update(TaskRequest $request, string $id): TaskResource
    {
        $task = $this->findTask($id);
        $task->update($request->taskAttributes());

        return new TaskResource($task);
    }

    /** Delete a task */
    #[ApiResponse(400, 'Invalid task id', type: ErrorBody::class)]
    #[ApiResponse(404, 'Task not found', type: ErrorBody::class)]
    public function destroy(string $id): Response
    {
        $this->findTask($id)->delete();

        return response()->noContent();
    }

    // Anything that is not a plain non-negative integer that fits into SQLite is a malformed request (400)
    private function findTask(string $id): Task
    {
        if (! preg_match('/^[0-9]+$/', $id) || filter_var($id, FILTER_VALIDATE_INT) === false) {
            throw new BadRequestHttpException('Invalid task id');
        }

        return Task::find((int) $id) ?? throw new NotFoundHttpException('Task not found');
    }
}