namespace Backend.Contexts;

using Models;

public static class SeedData
{
    public static async Task InitializeAsync(WebApplication app)
    {
        using var scope = app.Services.CreateAsyncScope();
        GSContext db = scope.ServiceProvider.GetRequiredService<GSContext>();
        await db.Database.EnsureDeletedAsync();
        await db.Database.EnsureCreatedAsync();

        Genre strategy = new Genre { ID = Guid.NewGuid(), Name = "Strategy" };
        Genre action = new Genre { ID = Guid.NewGuid(), Name = "Action" };
        Genre family = new Genre { ID = Guid.NewGuid(), Name = "Family" };

        Game cardguard = new Game
        {
            ID = Guid.NewGuid(),
            Name = "Cardguard",
            Publisher = "Wisozk and Sons",
            ReleaseYear = 1981,
            MinPlayers = 3,
            MaxPlayers = 11,
            Description = "Quis augue luctus tincidunt nulla mollis molestie lorem quisque ut erat curabitur gravida nisi at nibh in hac habitasse platea."
        };

        Game viva = new Game
        {
            ID = Guid.NewGuid(),
            Name = "Viva",
            Publisher = "Huels LLC",
            ReleaseYear = 1998,
            MinPlayers = 1,
            MaxPlayers = 2,
            Description = "Lectus in quam fringilla rhoncus mauris enim leo rhoncus sed vestibulum sit amet cursus.",
            ImageURL = "https://picsum.photos/1920/1080"
        };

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
