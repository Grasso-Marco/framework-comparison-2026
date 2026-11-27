<?php

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

// Request body of POST and PUT. Validation: constraints as attributes, checked by the validator
// when the controller argument is mapped (#[MapRequestPayload]). The messages are part of the API contract.
class TaskInput
{
    public const TITLE_REQUIRED = 'Title is required';
    public const STATUS = 'Status must be one of: new, doing, done';
    public const PRIORITY = 'Priority must be one of: low, medium, high';
    public const DUE_DATE = 'Due date must be a valid date (YYYY-MM-DD)';

    // Message for a property with the wrong JSON type (for example a number instead of a string)
    public const WRONG_TYPE = [
        'title' => self::TITLE_REQUIRED,
        'descriptionShort' => 'Short description must be a string',
        'descriptionLong' => 'Long description must be a string',
        'status' => self::STATUS,
        'priority' => self::PRIORITY,
        'dueDate' => self::DUE_DATE,
    ];

    // Property hooks (PHP 8.4) trim the title and the due date when they are set
    #[Assert\NotBlank(message: self::TITLE_REQUIRED)]
    #[Assert\Length(max: 120, maxMessage: 'Title must be at most 120 characters')]
    public ?string $title = null {
        set => $value === null ? null : trim($value);
    }

    #[Assert\Length(max: 255, maxMessage: 'Short description must be at most 255 characters')]
    public ?string $descriptionShort = null;

    #[Assert\Length(max: 5000, maxMessage: 'Long description must be at most 5000 characters')]
    public ?string $descriptionLong = null;

    // Optional (default "new"), but an explicit null is rejected
    #[Assert\NotNull(message: self::STATUS)]
    #[Assert\Choice(choices: ['new', 'doing', 'done'], message: self::STATUS)]
    public ?string $status = 'new';

    // Required: a missing value is null
    #[Assert\NotNull(message: self::PRIORITY)]
    #[Assert\Choice(choices: ['low', 'medium', 'high'], message: self::PRIORITY)]
    public ?string $priority = null;

    // Blank is allowed (stored as NULL), anything else must be a real date
    #[Assert\Date(message: self::DUE_DATE)]
    public ?string $dueDate = null {
        set => $value === null ? null : trim($value);
    }
}
