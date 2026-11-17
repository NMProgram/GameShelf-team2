namespace Backend.Contexts;

using Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

internal class GameConfiguration : IEntityTypeConfiguration<Game>
{
    public void Configure(EntityTypeBuilder<Game> table)
    {
        table.HasData(
            new Game
            {
                ID = Guid.NewGuid(),
                Name = "Cardguard",
                Publisher = "Wisozk and Sons",
                ReleaseYear = 1981,
                MinPlayers = 3,
                MaxPlayers = 11,
                Description = "quis augue luctus tincidunt nulla mollis molestie lorem quisque ut erat curabitur gravida nisi at nibh in hac habitasse platea"
            },
            new Game
            {
                ID = Guid.NewGuid(),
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