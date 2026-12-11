namespace Backend.Contexts;

using Backend.Contexts.Factories;

using Microsoft.EntityFrameworkCore;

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

        Game tresZap = GameFactory.TresZap;

        Game viva = GameFactory.Viva;

        GameGenre[] combinations = [
            new GameGenre { GameID = cardguard.ID, GenreID = action.ID },
            new GameGenre { GameID = viva.ID, GenreID = action.ID },
            new GameGenre { GameID = cardguard.ID, GenreID = family.ID },
            new GameGenre { GameID = tresZap.ID, GenreID = strategy.ID }
        ];

        // Game Sessions
        Guid qiqi_id = Guid.NewGuid();
        Guid monopoly_id = Guid.NewGuid();
        Guid catan_id = Guid.NewGuid();
        DateTimeOffset today = DateTimeOffset.UtcNow;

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
        DateTimeOffset signupStart = today.AddDays(-2);
        SessionSignup[] signups = [
            new SessionSignup {
                SessionID = monopoly_id,
                MemberID = Guid.NewGuid(),
                CreationDate = signupStart,
                BroughtGame = cardguard,
            },

            new SessionSignup {
                SessionID = monopoly_id,
                MemberID = Guid.NewGuid(),
                CreationDate = signupStart.AddHours(1),
            },
        ];


        await db.Set<Game>().AddRangeAsync(cardguard, viva, tresZap);
        await db.Set<Genre>().AddRangeAsync(strategy, family, action);
        await db.Set<GameGenre>().AddRangeAsync(combinations);
        await db.Set<GameSession>().AddRangeAsync(sessions);
        await db.Set<SessionSignup>().AddRangeAsync(signups);

        await db.SaveChangesAsync();
    }
}
