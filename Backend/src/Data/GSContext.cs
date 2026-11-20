namespace Backend.Contexts;

using Models;
using Configurations;
using Microsoft.EntityFrameworkCore;

public class GSContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<Game> Games { get; init; }
    public DbSet<Genre> Genres { get; init; }
    public DbSet<GameGenre> GameGenre { get; init; }
    public DbSet<GameSession> GameSessions { get; init; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfiguration(new GameConfiguration());
        modelBuilder.ApplyConfiguration(new GenreConfiguration());
        modelBuilder.ApplyConfiguration(new GameGenreConfiguration());
        modelBuilder.ApplyConfiguration(new GameSessionConfiguration());
        base.OnModelCreating(modelBuilder);
    }
}
