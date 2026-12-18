namespace Backend.Services;

using Bogoware.Monads;

using DTOs;

public interface IGameSessionService
{
    Task<GameSessionResponse[]> GetUpcoming();
    Task<Maybe<GameSessionDetailResponse>> GetByID(Guid id);
    Task<Maybe<GameSessionResponse>> Create(CreateGameSessionRequest request);
    Task<Result<GameSessionResponse>> Update(Guid sessionID, UpdateGameSessionRequest request);
    Task<bool> Delete(Guid sessionID);
}
