namespace Backend.Contexts.Configurations;

using Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

internal class GameGenreConfiguration : IEntityTypeConfiguration<GameGenre>
{
    public void Configure(EntityTypeBuilder<GameGenre> entity)
    {
        entity.HasKey(gg => new { gg.GameID, gg.GenreID });

        entity.HasData(
            new GameGenre
            {
                GameID = Guid.Parse(GameConfiguration.Cardguard),
                GenreID = Guid.Parse(GenreConfiguration.Strategy)
            },
            new GameGenre
            {
                GameID = Guid.Parse(GameConfiguration.Viva),
                GenreID = Guid.Parse(GenreConfiguration.Strategy)
            },
            new GameGenre
            {
                GameID = Guid.Parse(GameConfiguration.Cardguard),
                GenreID = Guid.Parse(GenreConfiguration.Action)
            }
        );
    }
}