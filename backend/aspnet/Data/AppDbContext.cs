using Microsoft.EntityFrameworkCore;
using TasksApi.Models;

namespace TasksApi.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<TaskItem> Tasks => Set<TaskItem>();

    // ORM mapping: PascalCase properties onto the snake_case columns of the EXISTING table.
    // The schema comes from database/schema.sql only (no EnsureCreated, no migrations).
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TaskItem>(task =>
        {
            task.ToTable("tasks");
            task.Property(t => t.DescriptionShort).HasColumnName("description_short");
            task.Property(t => t.DescriptionLong).HasColumnName("description_long");
            task.Property(t => t.DateCreated).HasColumnName("date_created");
            task.Property(t => t.DueDate).HasColumnName("due_date");
        });
    }
}
