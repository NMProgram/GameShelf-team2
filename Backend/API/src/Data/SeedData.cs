namespace Backend.Contexts;

using Backend.Contexts.Factories;

using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

using Models;

public static class SeedData
{
    public static async Task InitializeAsync(WebApplication app)
    {
        using var scope = app.Services.CreateAsyncScope();
        GSContext db = scope.ServiceProvider.GetRequiredService<GSContext>();
        await db.Database.EnsureDeletedAsync();
        await db.Database.MigrateAsync();

        // Games
        Genre strategy = GenreFactory.Strategy;
        Genre action = GenreFactory.Action;
        Genre family = GenreFactory.Family;

        Game cardguard = GameFactory.Cardguard;

        Game tresZap = GameFactory.TresZap;

        Game viva = GameFactory.Viva;

        GameGenre[] gameGenres = [
            new GameGenre { GameID = cardguard.ID, GenreID = action.ID },
            new GameGenre { GameID = viva.ID, GenreID = action.ID },
            new GameGenre { GameID = cardguard.ID, GenreID = family.ID },
            new GameGenre { GameID = tresZap.ID, GenreID = strategy.ID }
        ];

        // Trades

        TradeOffer offer1 = TradeOfferFactory.TresZapToViva;
        TradeOffer offer2 = TradeOfferFactory.VivaToCardguard;

        // Members

        Role member = RoleFactory.Member;
        Role admin = RoleFactory.Admin;
        Member qiqi = MemberFactory.Qiqi;
        Member john = MemberFactory.John;
        Member anna = MemberFactory.Anna;
        qiqi.Password = new PasswordHasher<Member>().HashPassword(qiqi, qiqi.Password);
        john.Password = new PasswordHasher<Member>().HashPassword(john, john.Password);
        anna.Password = new PasswordHasher<Member>().HashPassword(anna, anna.Password);

        // Game Sessions
        Guid monopoly_id = Guid.NewGuid();
        Guid catan_id = Guid.NewGuid();
        DateTimeOffset today = DateTimeOffset.UtcNow;

        GameSession[] sessions = [
            new GameSession {
                ID = monopoly_id,
                Host = qiqi,
                Title = "Monopoly Night",
                StartTime = today.AddDays(2),
                Place = "Room 203",
                SeatCapacity = 6,
            },

            new GameSession {
                ID = catan_id,
                Host = qiqi,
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
                Member = qiqi,
                CreationDate = signupStart,
                BroughtGame = cardguard,
            },

            new SessionSignup {
                SessionID = monopoly_id,
                Member = john,
                CreationDate = signupStart.AddHours(1),
            },
        ];

        await db.Set<Role>().AddRangeAsync(member, admin);
        await db.Set<Member>().AddRangeAsync(qiqi, john, anna);
        await db.Set<Game>().AddRangeAsync(cardguard, viva, tresZap);
        await db.Set<Genre>().AddRangeAsync(strategy, family, action);
        await db.Set<GameGenre>().AddRangeAsync(gameGenres);
        await db.Set<TradeOffer>().AddRangeAsync(offer1, offer2);
        await db.Set<GameSession>().AddRangeAsync(sessions);
        await db.Set<SessionSignup>().AddRangeAsync(signups);

        await db.SaveChangesAsync();
    }
}
