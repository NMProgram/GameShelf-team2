namespace Backend.Contexts;

using Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

internal class GenreConfiguration : IEntityTypeConfiguration<Genre>
{
    public void Configure(EntityTypeBuilder<Genre> table)
    {
        table.HasData(
            new Genre
            {
                ID = Guid.NewGuid(),
                Name = "Strategy"
            },
            new Genre
            {
                ID = Guid.NewGuid(),
                Name = "Action"
            },
            new Genre
            {
                ID = Guid.NewGuid(),
                Name = "Family"
            }
        );
    }
}