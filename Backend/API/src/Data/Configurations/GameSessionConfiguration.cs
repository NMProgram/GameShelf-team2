namespace Backend.Contexts.Configurations;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

using Models;

internal class GameSessionConfiguration : IEntityTypeConfiguration<GameSession>
{
    public void Configure(EntityTypeBuilder<GameSession> entity)
    {
        entity.HasMany(session => session.Signups)
            .WithOne()
            .HasForeignKey(signup => signup.SessionID);

        // Member needs to be built first

        // entity.HasOne(Member)
        // .WithMany()
        // .HasForeignKey(s => s.HostID);
    }
}
