namespace Backend.Exceptions;

public class NotFoundException : StatusException
{
    public NotFoundException(string message) : base(message)
    {
    }

    public override int Code => StatusCodes.Status404NotFound;
}