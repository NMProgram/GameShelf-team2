namespace Backend.Services;

using System.Linq.Expressions;
using Backend.Exceptions;
using DTOs;
using Models;
using Repos;

public class GameService : IGameService
{
    private readonly IRepository<Game> _games;
    private readonly IRepository<Genre> _genres;

    public GameService(IRepository<Game> games, IRepository<Genre> genres)
    {
        _games = games;
        _genres = genres;
    }

    public async Task<GameResponse> FindByName(string? name)
    {
        name ??= string.Empty;
        Game? game = await _games.FirstAsync(Find(name), g => g.Genres);
        NotFoundException.ThrowIfNull(game);
        return ToResponse(game);
    }

    static Expression<Func<Game, bool>> Find(string name) => game => game.Name.ToLower().Equals(name.ToLower());

    public async Task<ICollection<GameResponse>> GetAllGames()
    {
        ICollection<Game> games = await _games.ManyAsync(_ => true, g => g.Genres);
        return games.Select(ToResponse).ToArray();
    }

    public async Task<GameResponse> AddGame(GameRequest req)
    {
        ICollection<Genre> genres = await _genres.ManyAsync(g => req.Genres.Contains(g.ID));
        var game = new Game
        {
            Name = req.Name,
            Publisher = req.Publisher,
            ReleaseYear = req.ReleaseYear,
            MinPlayers = req.MinPlayers,
            MaxPlayers = req.MaxPlayers,
            Description = req.Description,
            ImageURL = req.ImageURL,
            Genres = genres
        };

        _games.Add(game);
        await _games.SaveAsync();

        return ToResponse(game);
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