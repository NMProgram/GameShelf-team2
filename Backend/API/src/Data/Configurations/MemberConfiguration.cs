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

internal class TradeOfferConfiguration : IEntityTypeConfiguration<TradeOffer>
{
    public void Configure(EntityTypeBuilder<TradeOffer> entity)
    {
        entity.HasOne(t => t.OfferGame).WithMany()
        .HasForeignKey(t => t.OfferGameID).OnDelete(DeleteBehavior.Cascade);

        entity.HasOne(t => t.ReceiveGame).WithMany()
        .HasForeignKey(t => t.ReceiveGameID).OnDelete(DeleteBehavior.Cascade);

        entity.Navigation(t => t.OfferGame).AutoInclude();
        entity.Navigation(t => t.ReceiveGame).AutoInclude();
    }
}
