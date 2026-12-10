namespace Backend.Services;

using System.Linq.Expressions;

using Bogoware.Monads;

using DTOs;

using Exceptions;

using Microsoft.AspNetCore.Razor.TagHelpers;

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

    public async Task<Result<GameResponse>> FindByName(string name)
    {
        Maybe<Game> game = await _games.FirstAsync(Find(name), g => g.Genres);

        return game.Match(
            some => ToResponse(some),
            () => Result.Failure<GameResponse>($"Game `{name}` does not exist.")
        );
    }

    static Expression<Func<Game, bool>> Find(string name) => game => game.Name.ToLower().Equals(name.ToLower());

    public async Task<ICollection<GameResponse>> GetAllGames()
    {
        ICollection<Game> games = await _games.ManyAsync(_ => true, g => g.Genres);
        return games.Select(ToResponse).ToArray();
    }

    public async Task<Result<GameResponse>> AddGame(GameRequest req)
    {
        Maybe<Game> result = await _games.FirstAsync(Find(req.Name));
        if (result.IsSome)
        {
            return Result.Failure<GameResponse>($"Game `{req.Name}` already exists.");
        }

        ICollection<Genre> genres = await _genres.ManyAsync(g => req.Genres.Contains(g.Name));
        Game game = FromRequest(req, genres);

        _games.Add(game);
        await _games.SaveAsync();

        return ToResponse(game);
    }

    public async Task<bool> DeleteByName(string name)
    {
        async Task<bool> HandleDelete(Game game)
        {
            _games.Delete(game);
            await _games.SaveAsync();
            return true;
        }

        Maybe<Game> result = await _games.FirstAsync(Find(name));
        return await result.Match(
            mapValue: HandleDelete,
            none: () => false
        );
    }
}
