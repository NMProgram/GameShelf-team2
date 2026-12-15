namespace Backend.Services;

using Bogoware.Monads;

using DTOs;

public interface IGameSessionService
{
    Task<GameSessionResponse[]> GetUpcoming();
    Task<Maybe<GameSessionDetailResponse>> GetByID(Guid id);
    Task<Maybe<GameSessionResponse>> Create(CreateGameSessionRequest request);
    Task<Result<SignupResult>> SignUp(Guid sessionID, SignupRequest request);
}
