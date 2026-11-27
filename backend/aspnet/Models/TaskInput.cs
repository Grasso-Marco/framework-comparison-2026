using System.ComponentModel.DataAnnotations;
using System.Globalization;

namespace TasksApi.Models;

// The messages are part of the API contract
public static class TaskMessages
{
    public const string TitleRequired = "Title is required";
    public const string TitleLength = "Title must be at most 120 characters";
    public const string DescriptionShortLength = "Short description must be at most 255 characters";
    public const string DescriptionLongLength = "Long description must be at most 5000 characters";
    public const string Status = "Status must be one of: new, doing, done";
    public const string Priority = "Priority must be one of: low, medium, high";
    public const string DueDate = "Due date must be a valid date (YYYY-MM-DD)";

    // Message for a property with the wrong JSON type (for example a number instead of a string)
    public static string? WrongType(string field) => field switch
    {
        "title" => TitleRequired,
        "descriptionShort" => "Short description must be a string",
        "descriptionLong" => "Long description must be a string",
        "status" => Status,
        "priority" => Priority,
        "dueDate" => DueDate,
        _ => null,
    };
}

// Request body of POST and PUT. Validation: DataAnnotations attributes, checked automatically
// by [ApiController] before the action runs.
public class TaskInput
{
    // The title is trimmed when it is set (C# 14 `field` keyword)
    [Required(ErrorMessage = TaskMessages.TitleRequired)]
    [MaxLength(120, ErrorMessage = TaskMessages.TitleLength)]
    public string? Title { get; init => field = value?.Trim(); }

    [MaxLength(255, ErrorMessage = TaskMessages.DescriptionShortLength)]
    public string? DescriptionShort { get; init; }

    [MaxLength(5000, ErrorMessage = TaskMessages.DescriptionLongLength)]
    public string? DescriptionLong { get; init; }

    // Optional (default "new"), but an explicit null is rejected
    [AllowedValues("new", "doing", "done", ErrorMessage = TaskMessages.Status)]
    public string? Status { get; init; } = "new";

    // Required: a missing value is null, which is not an allowed value
    [AllowedValues("low", "medium", "high", ErrorMessage = TaskMessages.Priority)]
    public string? Priority { get; init; }

    [DueDate]
    public string? DueDate { get; init; }
}

// Custom validation attribute: null and blank are allowed (stored as NULL), anything else must be a real date
[AttributeUsage(AttributeTargets.Property)]
public class DueDateAttribute() : ValidationAttribute(TaskMessages.DueDate)
{
    public override bool IsValid(object? value) =>
        value is null
        || (value is string text
            && (string.IsNullOrWhiteSpace(text)
                || DateOnly.TryParseExact(text, "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.None, out _)));
}
