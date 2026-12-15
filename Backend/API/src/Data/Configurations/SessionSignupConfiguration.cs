namespace Backend.Contexts.Configurations;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

using Models;

internal class SessionSignupConfiguration : IEntityTypeConfiguration<SessionSignup>
{
    public void Configure(EntityTypeBuilder<SessionSignup> entity)
    {
        entity.HasKey(signup => new { signup.SessionID, signup.MemberID });

        entity.HasOne(signup => signup.BroughtGame).WithMany()
        .HasForeignKey(s => s.BroughtGameID).OnDelete(DeleteBehavior.SetNull);

        entity.Navigation(signup => signup.BroughtGame).AutoInclude();
        entity.Navigation(signup => signup.Member).AutoInclude();

        entity.HasOne(signup => signup.Member).WithMany().HasForeignKey(signup => signup.MemberID);
    }
}
