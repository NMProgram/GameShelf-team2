namespace Backend.Contexts;

using Configurations;

using Microsoft.EntityFrameworkCore;

using Models;

public class GSContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<Game> Games { get; init; }
    public DbSet<Genre> Genres { get; init; }
    public DbSet<GameGenre> GameGenre { get; init; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfiguration(new GameConfiguration());
        modelBuilder.ApplyConfiguration(new GenreConfiguration());
        modelBuilder.ApplyConfiguration(new GameGenreConfiguration());
        base.OnModelCreating(modelBuilder);
    }
}
