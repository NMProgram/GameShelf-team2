namespace Backend.Contexts.Configurations;

using Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

internal class GameSessionConfiguration : IEntityTypeConfiguration<GameSession>
{
    public void Configure(EntityTypeBuilder<GameSession> entity)
    {
        // Member needs to be built first

        // entity.HasOne(Member)
        // .WithMany()
        // .HasForeignKey(s => s.HostID);
    }
}