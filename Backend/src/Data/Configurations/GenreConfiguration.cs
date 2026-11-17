namespace Backend.Contexts.Configurations;

using Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

internal class GenreConfiguration : IEntityTypeConfiguration<Genre>
{
    internal const string Strategy = "f3b95480-e2c5-11f1-a86e-0800200c9a66";
    internal const string Action = "fa78a000-e2c5-11f1-a86e-0800200c9a66";
    internal const string Family = "06800050-e2c6-11f1-a86e-0800200c9a66";

    public void Configure(EntityTypeBuilder<Genre> entity)
    {
        entity.HasMany(genre => genre.Games)
        .WithMany(game => game.Genres)
        .UsingEntity<GameGenre>();

        entity.HasData(
            new Genre
            {
                ID = Guid.Parse(Strategy),
                Name = "Strategy"
            },
            new Genre
            {
                ID = Guid.Parse(Action),
                Name = "Action"
            },
            new Genre
            {
                ID = Guid.Parse(Family),
                Name = "Family"
            }
        );
    }
}