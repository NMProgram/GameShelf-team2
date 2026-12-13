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
            Status = StatusCodes.Status500InternalServerError,
            Title = exception.Message
        };

        _logger.LogError(exception, "Unhandled exception.");

        ctx.Response.StatusCode = details.Status.Value;

        await ctx.Response.WriteAsJsonAsync(details, cancellationToken);
        return true;
    }
}
