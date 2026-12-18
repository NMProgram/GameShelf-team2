namespace Backend.Services;

using Bogoware.Monads;

using DTOs;

public interface ISessionSignupService
{
    Task<Result<SignupResult>> SignUp(Guid sessionID, SignupRequest request);
    Task<Result<bool>> RemoveSignup(Guid sessionID, Guid memberID);
}
