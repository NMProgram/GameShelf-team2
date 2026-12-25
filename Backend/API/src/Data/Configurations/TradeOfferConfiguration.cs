namespace Backend.Contexts.Configurations;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

using Models;

internal class TradeOfferConfiguration : IEntityTypeConfiguration<TradeOffer>
{
    public void Configure(EntityTypeBuilder<TradeOffer> entity)
    {
        entity.HasOne(t => t.OfferGame).WithMany()
        .HasForeignKey(t => t.OfferGameID).OnDelete(DeleteBehavior.Cascade);

        entity.HasOne(t => t.ReceiveGame).WithMany()
        .HasForeignKey(t => t.ReceiveGameID).OnDelete(DeleteBehavior.Cascade);

        entity.HasOne(t => t.Sender).WithMany()
        .HasForeignKey(t => t.SenderID).OnDelete(DeleteBehavior.Cascade);

        entity.Navigation(t => t.Sender).AutoInclude();
        entity.Navigation(t => t.OfferGame).AutoInclude();
        entity.Navigation(t => t.ReceiveGame).AutoInclude();
    }
}
