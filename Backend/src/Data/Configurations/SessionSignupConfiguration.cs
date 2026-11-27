namespace Backend.Contexts.Configurations;

using Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

internal class SessionSignupConfiguration : IEntityTypeConfiguration<SessionSignup>
{
    public void Configure(EntityTypeBuilder<SessionSignup> entity)
    {
        entity.HasKey(signup => new { signup.SessionID, signup.MemberID});
        
        // Member needs to be built first
        //entity.HasOne<Member>().WithMany().HasForeignKey(signup => signup.MemberID);
    }
}