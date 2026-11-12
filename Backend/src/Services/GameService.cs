using Backend.DTOs;
using Backend.Models;
using Backend.Repos;

namespace Backend.Services;

public class GameService : IGameService
{
    private readonly IRepository<Game> _repo;

    public GameService(IRepository<Game> repo) => _repo = repo;

    public Task<GameResponse?> FindByName(string name)
    {
        throw new NotImplementedException();
    }
}