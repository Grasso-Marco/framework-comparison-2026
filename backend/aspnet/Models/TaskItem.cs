namespace TasksApi.Models;

// Entity: one row of the existing `tasks` table (the mapping is configured in AppDbContext).
// Dates are plain strings, the database stores ISO text and the API uses the same format.
public class TaskItem
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string? DescriptionShort { get; set; }
    public string? DescriptionLong { get; set; }
    public string Status { get; set; } = "new";
    public string Priority { get; set; } = "";
    public string DateCreated { get; set; } = "";
    public string? DueDate { get; set; }
}
