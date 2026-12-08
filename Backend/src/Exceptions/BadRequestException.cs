namespace Backend.Exceptions;

public class BadRequestException : StatusException
{
    public BadRequestException(string message) : base(message) { }

    public override int Code => StatusCodes.Status400BadRequest;
}
