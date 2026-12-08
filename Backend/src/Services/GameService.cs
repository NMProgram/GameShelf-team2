namespace Backend.Services;

using System.Linq.Expressions;

using DTOs;

using Exceptions;

using Models;

using Repos;

using static Contexts.Factories.GameConverter;

public class GameService : IGameService
{
    private readonly IRepository<Game> _games;
    private readonly IRepository<Genre> _genres;

    public GameService(IRepository<Game> games, IRepository<Genre> genres)
    {
        _games = games;
        _genres = genres;
    }

    public async Task<GameResponse> FindByName(string name)
    {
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
        Game? result = await _games.FirstAsync(Find(req.Name));
        if (result is not null)
        {
            throw new BadRequestException($"Game `{req.Name}` already exists.");
        }

        ICollection<Genre> genres = await _genres.ManyAsync(g => req.Genres.Contains(g.Name));
        Game game = FromRequest(req, genres);

        _games.Add(game);
        await _games.SaveAsync();

        return ToResponse(game);
    }
}
