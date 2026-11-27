using System.ComponentModel.DataAnnotations;
using System.Globalization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TasksApi.Data;
using TasksApi.Models;

namespace TasksApi.Controllers;

// Routing: attribute routes on the controller. [ApiController] adds automatic model validation
// (see the InvalidModelStateResponseFactory in Program.cs).
// Dependency injection: the DbContext arrives through the primary constructor.
[ApiController]
[Route("api/tasks")]
[Produces("application/json")]
[ProducesResponseType<ErrorResponse>(StatusCodes.Status400BadRequest)]
public class TasksController(AppDbContext db) : ControllerBase
{
    private static readonly ErrorResponse NotFoundBody = new("Task not found");

    [HttpGet]
    [ProducesResponseType<List<TaskItem>>(StatusCodes.Status200OK)]
    public async Task<List<TaskItem>> GetAll() => await db.Tasks.AsNoTracking().OrderBy(t => t.Id).ToListAsync();

    [HttpGet("{id}")]
    [ProducesResponseType<TaskItem>(StatusCodes.Status200OK)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TaskItem>> GetOne([Range(0, int.MaxValue)] int id)
    {
        var task = await db.Tasks.FindAsync(id);
        return task is null ? NotFound(NotFoundBody) : task;
    }

    [HttpPost]
    [ProducesResponseType<TaskItem>(StatusCodes.Status201Created)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<TaskItem>> Create(TaskInput input)
    {
        // date_created is set here, never by the client. Format: 2026-11-27T09:30:00Z
        var task = new TaskItem { DateCreated = DateTime.UtcNow.ToString("yyyy-MM-dd'T'HH:mm:ss'Z'", CultureInfo.InvariantCulture) };
        Apply(task, input);
        db.Tasks.Add(task);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetOne), new { id = task.Id }, task);
    }

    [HttpPut("{id}")]
    [ProducesResponseType<TaskItem>(StatusCodes.Status200OK)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<TaskItem>> Update([Range(0, int.MaxValue)] int id, TaskInput input)
    {
        var task = await db.Tasks.FindAsync(id);
        if (task is null) return NotFound(NotFoundBody);
        Apply(task, input);
        await db.SaveChangesAsync();
        return task;
    }

    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete([Range(0, int.MaxValue)] int id)
    {
        var task = await db.Tasks.FindAsync(id);
        if (task is null) return NotFound(NotFoundBody);
        db.Tasks.Remove(task);
        await db.SaveChangesAsync();
        return NoContent();
    }

    // Blank optional strings are stored as NULL (the title is already trimmed by TaskInput)
    private static string? OrNull(string? value) => string.IsNullOrWhiteSpace(value) ? null : value;

    private static void Apply(TaskItem task, TaskInput input)
    {
        task.Title = input.Title!;
        task.DescriptionShort = OrNull(input.DescriptionShort);
        task.DescriptionLong = OrNull(input.DescriptionLong);
        task.Status = input.Status!;
        task.Priority = input.Priority!;
        task.DueDate = OrNull(input.DueDate);
    }
}
