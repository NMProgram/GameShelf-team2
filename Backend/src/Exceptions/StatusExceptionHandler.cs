namespace Backend.Exceptions;

using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

public class StatusExceptionHandler : IExceptionHandler
{
    private readonly ILogger<StatusExceptionHandler> _logger;

    public StatusExceptionHandler(ILogger<StatusExceptionHandler> logger)
    {
        _logger = logger;
    }

    public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception exception, CancellationToken cancellationToken)
    {
        ProblemDetails details = new ProblemDetails
        {
            Status = GetStatus(exception),
            Title = GetMessage(exception)
        };

        if (details.Status.Value == StatusCodes.Status500InternalServerError)
        {
            _logger.LogError(exception, "Unhandled exception.");
        }

        ctx.Response.StatusCode = details.Status.Value;

        await ctx.Response.WriteAsJsonAsync(details, cancellationToken);
        return true;
    }

    private static int GetStatus(Exception ex) => ex is StatusException statusEx ? statusEx.Code : StatusCodes.Status500InternalServerError;

    private static string GetMessage(Exception ex) => ex is StatusException ? ex.Message : "An unexpected error occurred.";
}
