namespace Backend.Services;

using DTOs;

public interface IGameService
{
    Task<ICollection<GameResponse>> GetAllGames();
    Task<GameResponse> FindByName(string name);
    Task<GameResponse> AddGame(GameRequest req);
}
