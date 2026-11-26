namespace Backend.Services;

using System.Linq.Expressions;
using Backend.Exceptions;
using DTOs;
using Models;
using Repos;

public class GameService : IGameService
{
    private readonly IRepository<Game> _repo;

    public GameService(IRepository<Game> repo) => _repo = repo;

    public async Task<GameResponse> FindByName(string? name)
    {
        name ??= string.Empty;
        Game? game = await _repo.FirstAsync(Find(name), g => g.Genres);
        NotFoundException.ThrowIfNull(game);
        return ToResponse(game);
    }

    static Expression<Func<Game, bool>> Find(string name) => game => game.Name.ToLower().Equals(name.ToLower());

    public async Task<ICollection<GameResponse>> GetAllGames()
    {
        ICollection<Game> games = await _repo.ManyAsync(_ => true, g => g.Genres);
        return games.Select(ToResponse).ToArray();
    }

    private static GameResponse ToResponse(Game game) => new GameResponse
    {
        Name = game.Name,
        Publisher = game.Publisher,
        ReleaseYear = game.ReleaseYear,
        Genres = game.Genres.Select(genre => new GenreResponse() { Name = genre.Name }).ToArray(),
        MinPlayers = game.MinPlayers,
        MaxPlayers = game.MaxPlayers,
        Description = game.Description,
        ImageURL = game.ImageURL
    };
}