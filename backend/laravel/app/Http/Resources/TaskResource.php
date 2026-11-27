<?php

namespace App\Http\Resources;

use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Task */
class TaskResource extends JsonResource
{
    // API resource: the JSON shape of a task (snake_case columns -> camelCase fields)
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'descriptionShort' => $this->description_short,
            'descriptionLong' => $this->description_long,
            'status' => $this->status,
            'priority' => $this->priority,
            'dateCreated' => $this->date_created,
            'dueDate' => $this->due_date,
        ];
    }
}