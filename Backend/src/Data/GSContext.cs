namespace Backend.Contexts;

using Backend.Models;
using Microsoft.EntityFrameworkCore;

public class GSContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<Game> Games { get; init; }
    public DbSet<Genre> Genres { get; init; }
    public DbSet<GameGenre> GameGenre { get; init; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Game>()
        .HasMany(g => g.Genres)
        .WithMany(g => g.Games)
        .UsingEntity<GameGenre>();
    }
}