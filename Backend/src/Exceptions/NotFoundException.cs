namespace Backend.Exceptions;

using System.Diagnostics.CodeAnalysis;

public class NotFoundException : StatusException
{
    public NotFoundException() : base("Not Found")
    {
    }

    public static void ThrowIfNull([NotNull] object? obj)
    {
        if (obj is null)
        {
            throw new NotFoundException();
        }
    }

    public override int Code => StatusCodes.Status404NotFound;
}
