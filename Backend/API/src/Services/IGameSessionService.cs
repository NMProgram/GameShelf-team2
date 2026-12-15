namespace Backend.Services;

using Bogoware.Monads;

using DTOs;

public interface IGameSessionService
{
    Task<GameSessionResponse[]> GetUpcoming();
    Task<Maybe<GameSessionDetailResponse>> GetByID(Guid id);
    Task<GameSessionResponse> Create(CreateGameSessionRequest request);
    Task<Result<SignupResult>> SignUp(Guid sessionID, SignupRequest request);
    Task<bool> RemoveSignup(Guid sessionID, Guid memberID);
    Task<bool> Delete(Guid sessionID);
    Task<Maybe<GameSessionResponse>> Update(Guid sessionID, UpdateGameSessionRequest request);
}
