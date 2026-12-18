namespace Backend.Contexts;

using Microsoft.EntityFrameworkCore;

using Models;

public class GSContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<Game> Games { get; init; }
    public DbSet<Genre> Genres { get; init; }
    public DbSet<GameGenre> GameGenre { get; init; }
    public DbSet<GameSession> GameSessions { get; init; }
    public DbSet<SessionSignup> SessionSignups { get; set; }

    public DbSet<Member> Members { get; init; }

    public DbSet<TradeOffer> TradeOffers { get; init; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(GSContext).Assembly);
    }
}
