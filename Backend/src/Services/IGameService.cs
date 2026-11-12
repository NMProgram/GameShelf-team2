namespace Backend.Services;

using DTOs;

public interface IGameService
{
    Task<GameResponse?> FindByName(string name);
}