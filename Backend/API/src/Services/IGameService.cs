namespace Backend.Services;

using Bogoware.Monads;

using DTOs;

public interface IGameService
{
    Task<ICollection<GameResponse>> GetAllGames();
    Task<Result<GameResponse>> FindByName(string name);
    Task<Result<GameResponse>> AddGame(GameRequest req);
    Task<Result<GameResponse>> UpdateGame(GameRequest req);
    Task<bool> DeleteByName(string name);
}
