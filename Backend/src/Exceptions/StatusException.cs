namespace Backend.Exceptions;

public abstract class StatusException : Exception
{
    protected StatusException(string message) : base(message) { }   
    public abstract int Code { get; }
}
