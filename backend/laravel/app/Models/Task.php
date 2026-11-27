<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

// ORM mapping: describes the EXISTING table from database/schema.sql.
// Eloquent never creates or changes it (no migrations in this project).
// Attributes are the snake_case columns, TaskResource turns them into the camelCase JSON.
// Dates are plain text columns: the database stores ISO strings and so does the API.
class Task extends Model
{
    protected $table = 'tasks';

    public $timestamps = false;

    protected $fillable = ['title', 'description_short', 'description_long', 'status', 'priority', 'due_date'];
}