namespace Backend.Services;

using System.Linq.Expressions;

using Bogoware.Monads;

using DTOs;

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

    public async Task<ICollection<GameResponse>> GetAllGames()
    {
        ICollection<Game> games = await _games.ManyAsync(_ => true, g => g.Genres);
        return [.. games.Select(ToResponse)];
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

    public async Task<Result<GameResponse>> UpdateGame(GameRequest req)
    {
        Maybe<Game> game = await _games.FirstAsync(Find(req.Name));
        ICollection<Genre> genres = await _genres.ManyAsync(g => req.Genres.Contains(g.Name));
        
        async Task<Result<GameResponse>> OnSome(Game some)
        {
            some.Name = req.Name;
            some.Publisher = req.Publisher;
            some.ReleaseYear = req.ReleaseYear;
            some.MinPlayers = req.MinPlayers;
            some.MaxPlayers = req.MaxPlayers;
            some.Description = req.Description;
            some.Genres = genres;
            await _games.SaveAsync();

            return Result.Success(ToResponse(some));
        }

        Result<GameResponse> OnNone() => Result.Failure<GameResponse>("The game must exist to be updated.");

        return await game.Match(OnSome, OnNone);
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

    static Expression<Func<Game, bool>> Find(string name) => game => game.Name.ToLower().Equals(name.ToLower());
}
