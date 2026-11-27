<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;

// Request body of POST and PUT. Validation: a form request validates before the controller runs
// (a failure becomes a ValidationException, rendered as 422 in bootstrap/app.php).
// The messages are part of the API contract.
class TaskRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'title' => ['bail', 'required', 'string', 'max:120'],
            'descriptionShort' => ['bail', 'nullable', 'string', 'max:255'],
            'descriptionLong' => ['bail', 'nullable', 'string', 'max:5000'],
            // filled: optional (see prepareForValidation), but an explicit null is rejected
            'status' => ['bail', 'filled', 'in:new,doing,done'],
            'priority' => ['bail', 'required', 'in:low,medium,high'],
            'dueDate' => ['bail', 'nullable', 'date_format:Y-m-d'],
        ];
    }

    public function messages(): array
    {
        return [
            'title' => 'Title is required',
            'title.max' => 'Title must be at most 120 characters',
            'descriptionShort.string' => 'Short description must be a string',
            'descriptionShort.max' => 'Short description must be at most 255 characters',
            'descriptionLong.string' => 'Long description must be a string',
            'descriptionLong.max' => 'Long description must be at most 5000 characters',
            'status' => 'Status must be one of: new, doing, done',
            'priority' => 'Priority must be one of: low, medium, high',
            'dueDate' => 'Due date must be a valid date (YYYY-MM-DD)',
        ];
    }

    // Runs before the validation: broken JSON is a malformed request (400), the title is trimmed,
    // the status defaults to "new" and a blank due date counts as missing
    protected function prepareForValidation(): void
    {
        if ($this->isJson() && $this->getContent() !== '') {
            json_decode($this->getContent());
            if (json_last_error() !== JSON_ERROR_NONE) {
                throw new BadRequestHttpException('Invalid JSON body');
            }
        }

        $trim = fn (mixed $value) => is_string($value) ? trim($value) : $value;
        $dueDate = $trim($this->input('dueDate'));

        $this->merge([
            'title' => $trim($this->input('title')),
            'status' => $this->input('status', 'new'),
            'dueDate' => $dueDate === '' ? null : $dueDate,
        ]);
    }

    // Only the validated fields: an id or dateCreated sent by the client is ignored.
    // Blank optional strings are stored as NULL, the keys are the column names.
    public function taskAttributes(): array
    {
        $data = $this->validated();
        $orNull = fn (?string $value): ?string => $value === null || trim($value) === '' ? null : $value;

        return [
            'title' => $data['title'],
            'description_short' => $orNull($data['descriptionShort'] ?? null),
            'description_long' => $orNull($data['descriptionLong'] ?? null),
            'status' => $data['status'],
            'priority' => $data['priority'],
            'due_date' => $data['dueDate'] ?? null,
        ];
    }
}