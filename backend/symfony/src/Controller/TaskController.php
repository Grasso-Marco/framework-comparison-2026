<?php

namespace App\Controller;

use App\Dto\TaskInput;
use App\Entity\Task;
use Doctrine\ORM\EntityManagerInterface;
use Nelmio\ApiDocBundle\Attribute\Model;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Attribute\Route;

// Routing: #[Route] attributes map URLs and HTTP methods to controller methods.
// Dependency injection: the EntityManager is autowired through the constructor.
// The OA attributes only describe the endpoints for the OpenAPI document.
#[Route('/api/tasks')]
#[OA\Tag(name: 'tasks')]
#[OA\Response(response: 400, description: 'Malformed request', content: new OA\JsonContent(ref: '#/components/schemas/Error'))]
final class TaskController extends AbstractController
{
    public function __construct(private readonly EntityManagerInterface $em)
    {
    }

    #[Route('', methods: ['GET'])]
    #[OA\Get(summary: 'List all tasks')]
    #[OA\Response(response: 200, description: 'All tasks ordered by id', content: new OA\JsonContent(type: 'array', items: new OA\Items(ref: new Model(type: Task::class))))]
    public function list(): JsonResponse
    {
        return $this->json($this->em->getRepository(Task::class)->findBy([], ['id' => 'ASC']));
    }

    #[Route('/{id}', methods: ['GET'])]
    #[OA\Get(summary: 'Get one task')]
    #[OA\Parameter(name: 'id', in: 'path', required: true, schema: new OA\Schema(type: 'integer'))]
    #[OA\Response(response: 200, description: 'The task', content: new Model(type: Task::class))]
    #[OA\Response(response: 404, description: 'Task not found', content: new OA\JsonContent(ref: '#/components/schemas/Error'))]
    public function show(string $id): JsonResponse
    {
        return $this->json($this->findTask($id));
    }

    // The request body is mapped onto TaskInput and validated before the method runs (422 if invalid)
    #[Route('', methods: ['POST'])]
    #[OA\Post(summary: 'Create a task')]
    #[OA\Response(response: 201, description: 'The created task', content: new Model(type: Task::class))]
    #[OA\Response(response: 422, description: 'Validation failed', content: new OA\JsonContent(ref: '#/components/schemas/Error'))]
    public function create(#[MapRequestPayload] TaskInput $input): JsonResponse
    {
        $task = new Task();
        // date_created is set here, never by the client. Format: 2026-11-27T09:30:00Z
        $task->dateCreated = gmdate('Y-m-d\TH:i:s\Z');
        $this->apply($task, $input);
        $this->em->persist($task);
        $this->em->flush();

        return $this->json($task, Response::HTTP_CREATED);
    }

    #[Route('/{id}', methods: ['PUT'])]
    #[OA\Put(summary: 'Update a task (replaces all editable fields)')]
    #[OA\Parameter(name: 'id', in: 'path', required: true, schema: new OA\Schema(type: 'integer'))]
    #[OA\Response(response: 200, description: 'The updated task', content: new Model(type: Task::class))]
    #[OA\Response(response: 404, description: 'Task not found', content: new OA\JsonContent(ref: '#/components/schemas/Error'))]
    #[OA\Response(response: 422, description: 'Validation failed', content: new OA\JsonContent(ref: '#/components/schemas/Error'))]
    public function update(string $id, #[MapRequestPayload] TaskInput $input): JsonResponse
    {
        $task = $this->findTask($id);
        $this->apply($task, $input);
        $this->em->flush();

        return $this->json($task);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    #[OA\Delete(summary: 'Delete a task')]
    #[OA\Parameter(name: 'id', in: 'path', required: true, schema: new OA\Schema(type: 'integer'))]
    #[OA\Response(response: 204, description: 'Deleted')]
    #[OA\Response(response: 404, description: 'Task not found', content: new OA\JsonContent(ref: '#/components/schemas/Error'))]
    public function delete(string $id): Response
    {
        $this->em->remove($this->findTask($id));
        $this->em->flush();

        return new Response(status: Response::HTTP_NO_CONTENT);
    }

    // Anything that is not a plain non-negative integer is a malformed request (400)
    private function findTask(string $id): Task
    {
        $validId = filter_var($id, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0]]);
        if ($validId === false) {
            throw new BadRequestHttpException('Invalid task id');
        }

        return $this->em->find(Task::class, $validId) ?? throw new NotFoundHttpException('Task not found');
    }

    // Blank optional strings are stored as NULL (the title is already trimmed by TaskInput)
    private function apply(Task $task, TaskInput $input): void
    {
        $orNull = static fn (?string $value): ?string => $value === null || trim($value) === '' ? null : $value;

        $task->title = $input->title;
        $task->descriptionShort = $orNull($input->descriptionShort);
        $task->descriptionLong = $orNull($input->descriptionLong);
        $task->status = $input->status;
        $task->priority = $input->priority;
        $task->dueDate = $orNull($input->dueDate);
    }
}
