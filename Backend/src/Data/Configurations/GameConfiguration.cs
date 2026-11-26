namespace Backend.Contexts.Configurations;

using Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

internal class GameConfiguration : IEntityTypeConfiguration<Game>
{
    public void Configure(EntityTypeBuilder<Game> entity)
    {
        entity.HasMany(g => g.Genres)
        .WithMany(g => g.Games)
        .UsingEntity<GameGenre>();

        entity.HasIndex(g => g.Name).IsUnique();
    }
}