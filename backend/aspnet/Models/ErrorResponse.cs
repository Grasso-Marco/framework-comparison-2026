namespace TasksApi.Models;

// Body of every error response: { message, errors: [{ field, message }] }
public record FieldError(string Field, string Message);

public record ErrorResponse(string Message, FieldError[] Errors)
{
    public ErrorResponse(string message) : this(message, []) { }
}
