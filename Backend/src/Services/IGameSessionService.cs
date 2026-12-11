namespace Backend.Services;

using DTOs;

public interface IGameSessionService
{
    Task<GameSessionResponse[]> GetUpcoming();
    Task<GameSessionDetailResponse?> GetByID(Guid id);
    Task<GameSessionResponse> Create(CreateGameSessionRequest request);
    Task<SignupResult> SignUp(Guid sessionID, SignupRequest request);
}
