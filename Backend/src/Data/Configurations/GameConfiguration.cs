namespace Backend.Contexts.Configurations;

using Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

internal class GameConfiguration : IEntityTypeConfiguration<Game>
{
    internal const string Cardguard = "24e55f90-e2c6-11f1-a86e-0800200c9a66";
    internal const string Viva = "2be891e0-e2c6-11f1-a86e-0800200c9a66";

    public void Configure(EntityTypeBuilder<Game> entity)
    {
        entity.HasMany(g => g.Genres)
        .WithMany(g => g.Games)
        .UsingEntity<GameGenre>();

        entity.HasData(
            new Game
            {
                ID = Guid.Parse(Cardguard),
                Name = "Cardguard",
                Publisher = "Wisozk and Sons",
                ReleaseYear = 1981,
                MinPlayers = 3,
                MaxPlayers = 11,
                Description = "quis augue luctus tincidunt nulla mollis molestie lorem quisque ut erat curabitur gravida nisi at nibh in hac habitasse platea"
            },
            new Game
            {
                ID = Guid.Parse(Viva),
                Name = "Viva",
                Publisher = "Huels LLC",
                ReleaseYear = 1998,
                MinPlayers = 1,
                MaxPlayers = 2,
                Description = "lectus in quam fringilla rhoncus mauris enim leo rhoncus sed vestibulum sit amet cursus",
                Image = File.ReadAllBytes("src/Data/Media/monopoly.png")
            }
        );
    }
}