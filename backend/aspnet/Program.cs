using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;
using TasksApi.Data;
using TasksApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Dependency injection: the DbContext is registered once and injected per request.
// Mode=ReadWrite: the file must already exist (it is created by database/seed.sh, never by EF Core).
var databaseFile = Path.Combine(builder.Environment.ContentRootPath, "..", "..", "database", "tasks.db");
builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite($"Data Source={databaseFile};Mode=ReadWrite"));

builder.Services.AddCors(options => options.AddDefaultPolicy(policy => policy
    .WithOrigins(Enumerable.Range(1, 4).Select(n => $"http://localhost:300{n}").ToArray())
    .WithMethods("GET", "POST", "PUT", "DELETE")
    .WithHeaders("Content-Type")));

builder.Services.AddControllers().ConfigureApiBehaviorOptions(options =>
{
    options.InvalidModelStateResponseFactory = context => InvalidModelState(context);
    options.SuppressMapClientErrors = true; // no ProblemDetails, the status code pages below write the error body
});

// OpenAPI: the document is generated from the controllers, Scalar renders it
builder.Services.AddOpenApi();

var app = builder.Build();

// Middleware pipeline (order matters): unexpected errors -> JSON, CORS, then the endpoints
app.UseExceptionHandler(errorApp => errorApp.Run(context =>
{
    context.Response.StatusCode = StatusCodes.Status500InternalServerError;
    return context.Response.WriteAsJsonAsync(new ErrorResponse("Internal server error"));
}));

// Unknown routes and methods (404/405 without a body) use the same error body
app.UseStatusCodePages(context =>
{
    var response = context.HttpContext.Response;
    if (response.StatusCode == StatusCodes.Status405MethodNotAllowed) response.StatusCode = StatusCodes.Status404NotFound;
    var message = response.StatusCode == StatusCodes.Status404NotFound
        ? "Route not found"
        : ReasonPhrases.GetReasonPhrase(response.StatusCode);
    return response.WriteAsJsonAsync(new ErrorResponse(message));
});

app.UseCors();
app.MapControllers();
app.MapOpenApi("/docs/openapi.json");
app.MapScalarApiReference("/docs", options => options.WithOpenApiRoutePattern("/docs/openapi.json"));

app.Run();

// Turns failed model validation into the API's error body: 400 for a malformed request, 422 for invalid fields
static IActionResult InvalidModelState(ActionContext context)
{
    var invalid = context.ModelState
        .Where(entry => entry.Value!.Errors.Count > 0)
        .ToDictionary(entry => entry.Key, entry => entry.Value!.Errors[0].ErrorMessage);

    // The id in the URL is not a valid number
    if (invalid.ContainsKey("id")) return new BadRequestObjectResult(new ErrorResponse("Invalid task id"));

    // "$" is the JSON body as a whole (syntax error, not an object), "input" is a missing body
    if (invalid.ContainsKey("$") || invalid.Keys.All(key => key == "input" || key == ""))
    {
        return new BadRequestObjectResult(new ErrorResponse("Invalid JSON body"));
    }

    var errors = invalid
        .Where(entry => entry.Key != "input")
        .Select(entry => entry.Key.StartsWith("$.")
            // Wrong JSON type of a property, e.g. "$.priority"
            ? new FieldError(entry.Key[2..], TaskMessages.WrongType(entry.Key[2..]) ?? entry.Value)
            // DataAnnotations failure, the key is the C# property name
            : new FieldError(char.ToLowerInvariant(entry.Key[0]) + entry.Key[1..], entry.Value))
        .ToArray();
    return new UnprocessableEntityObjectResult(new ErrorResponse("Validation failed", errors));
}
