<?php

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

// ORM mapping: describes the EXISTING table from database/schema.sql.
// Doctrine never creates or updates it (no schema:update, no migrations).
// The camelCase properties are the JSON names, `name` points to the snake_case column.
// Dates are plain text columns, the database stores ISO strings and so does the API.
#[ORM\Entity]
#[ORM\Table(name: 'tasks')]
class Task
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    public ?int $id = null;

    #[ORM\Column(type: Types::TEXT)]
    public string $title = '';

    #[ORM\Column(name: 'description_short', type: Types::TEXT, nullable: true)]
    public ?string $descriptionShort = null;

    #[ORM\Column(name: 'description_long', type: Types::TEXT, nullable: true)]
    public ?string $descriptionLong = null;

    #[ORM\Column(type: Types::TEXT)]
    public string $status = 'new';

    #[ORM\Column(type: Types::TEXT)]
    public string $priority = '';

    #[ORM\Column(name: 'date_created', type: Types::TEXT)]
    public string $dateCreated = '';

    #[ORM\Column(name: 'due_date', type: Types::TEXT, nullable: true)]
    public ?string $dueDate = null;
}
