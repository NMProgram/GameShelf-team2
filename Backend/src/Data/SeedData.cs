namespace Backend.Contexts;

using Backend.Contexts.Factories;

using Models;

public static class SeedData
{
    public static async Task InitializeAsync(WebApplication app)
    {
        using var scope = app.Services.CreateAsyncScope();
        GSContext db = scope.ServiceProvider.GetRequiredService<GSContext>();
        await db.Database.EnsureDeletedAsync();
        await db.Database.EnsureCreatedAsync();

        Genre strategy = GenreFactory.Strategy;
        Genre action = GenreFactory.Action;
        Genre family = GenreFactory.Family;

        Game cardguard = GameFactory.Cardguard;

        Game viva = GameFactory.Viva;

        GameGenre[] combinations = [
            new GameGenre { GameID = cardguard.ID, GenreID = action.ID },
            new GameGenre { GameID = viva.ID, GenreID = action.ID },
            new GameGenre { GameID = cardguard.ID, GenreID = family.ID }
        ];

        await db.Set<Game>().AddRangeAsync(cardguard, viva);
        await db.Set<Genre>().AddRangeAsync(strategy, family, action);
        await db.Set<GameGenre>().AddRangeAsync(combinations);
        await db.SaveChangesAsync();
    }
}
