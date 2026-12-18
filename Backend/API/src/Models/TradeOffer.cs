namespace Backend.Models;

public class TradeOffer
{
    public Guid ID { get; init; } = Guid.NewGuid();
    public Guid OfferGameID { get; init; }
    public Guid ReceiveGameID { get; init; }

    public DateTimeOffset TimeOffered { get; init; }

    public Game OfferGame { get; init; } = null!;
    public Game ReceiveGame { get; init; } = null!;
}
