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

        TradeOffer offer1 = new TradeOffer { OfferGame = viva, ReceiveGame = tresZap, TimeOffered = DateTimeOffset.UtcNow };
        TradeOffer offer2 = new TradeOffer { OfferGame = tresZap, ReceiveGame = viva, TimeOffered = DateTimeOffset.UtcNow };
        TradeOffer offer3 = new TradeOffer { OfferGame = cardguard, ReceiveGame = tresZap, TimeOffered = DateTimeOffset.UtcNow };

        // Members

        Role member = new Role { Name = "Member" };
        Role admin = new Role { Name = "Admin" };
        Member qiqi = new Member { Name = "qiqi", Password = "JSKDDJKJIOJIOJIO", Email = "some@email.com", Role = member };
        Member john = new Member { ID = Guid.Parse("c0000000-0000-0000-0000-000000000001"), Name = "John", Password = "IHateThis", Email = "no@gmail.com", Role = member };
        Member anna = new Member { Name = "Anna", Password = "Admin123", Email = "admin@gmail.com", Role = admin };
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
        await db.Set<TradeOffer>().AddRangeAsync(offer1, offer2, offer3);
        await db.Set<GameSession>().AddRangeAsync(sessions);
        await db.Set<SessionSignup>().AddRangeAsync(signups);

        await db.SaveChangesAsync();
    }
}
