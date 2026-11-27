namespace Backend.Contexts;

using Backend.Migrations;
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
            Image = File.ReadAllBytes("src/Data/Media/monopoly.png")
        };

        GameGenre[] combinations = [
            new GameGenre { GameID = cardguard.ID, GenreID = action.ID },
            new GameGenre { GameID = viva.ID, GenreID = action.ID },
            new GameGenre { GameID = cardguard.ID, GenreID = family.ID }
        ];

        // Game Sessions
        Guid qiqi_id = Guid.NewGuid();
        Guid monopoly_id = Guid.NewGuid();
        Guid catan_id = Guid.NewGuid();
        DateTime today = DateTime.Today;

        GameSession[] sessions = [
            new GameSession {
                ID = monopoly_id,
                HostID = qiqi_id,
                Title = "Monopoly Night",
                StartTime = today.AddDays(2),
                Place = "Room 203",
                SeatCapacity = 6,
            },

            new GameSession {
                ID = catan_id,
                HostID = qiqi_id,
                Title = "Catan Night",
                StartTime = today.AddDays(3),
                Place = "Room 418",
                SeatCapacity = 4,
            }
        ];

        // Session Signups
        DateTime signupStart = today.AddDays(-2);
        SessionSignup[] signups = [
            new SessionSignup { 
                SessionID = monopoly_id,
                MemberID = Guid.NewGuid(),
                CreationDate = signupStart,
                BroughtGameID = cardguard.ID,
            },

            new SessionSignup { 
                SessionID = monopoly_id,
                MemberID = Guid.NewGuid(),
                CreationDate = signupStart.AddHours(1),
            },
        ];


        await db.Set<Game>().AddRangeAsync(cardguard, viva);
        await db.Set<Genre>().AddRangeAsync(strategy, family, action);
        await db.Set<GameGenre>().AddRangeAsync(combinations);
        await db.Set<GameSession>().AddRangeAsync(sessions);
        await db.Set<SessionSignup>().AddRangeAsync(signups);

        await db.SaveChangesAsync();
    }
}