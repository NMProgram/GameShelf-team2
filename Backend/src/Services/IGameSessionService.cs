namespace Backend.Services;

using DTOs;

public interface IGameSessionService
{
    Task<GameSessionResponse[]> GetUpcoming();
    Task<GameSessionResponse?> GetByID(Guid id);
}
