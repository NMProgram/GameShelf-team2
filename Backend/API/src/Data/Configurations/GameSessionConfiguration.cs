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

        entity.HasOne(session => session.Host)
            .WithMany()
            .HasForeignKey(s => s.HostID);
    }
}
