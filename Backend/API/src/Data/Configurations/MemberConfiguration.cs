namespace Backend.Contexts.Configurations;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

using Models;

internal class MemberConfiguration : IEntityTypeConfiguration<Member>
{
    public void Configure(EntityTypeBuilder<Member> entity)
    {
        entity.HasOne(m => m.Role).WithMany()
        .HasForeignKey(m => m.RoleID).OnDelete(DeleteBehavior.Cascade);

        entity.Navigation(m => m.Role).AutoInclude();
    }
}
