namespace Backend.Contexts.Configurations;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

using Models;

internal class GenreConfiguration : IEntityTypeConfiguration<Genre>
{
    public void Configure(EntityTypeBuilder<Genre> entity)
    {
        entity.HasMany(genre => genre.Games)
        .WithMany(game => game.Genres)
        .UsingEntity<GameGenre>();
    }
}
