namespace Backend.Models;

public class TradeOffer
{
    public Guid ID { get; init; } = Guid.NewGuid();
    public Guid SenderID { get; init; }
    public Guid OfferGameID { get; init; }
    public Guid ReceiveGameID { get; init; }

    public DateTimeOffset TimeOffered { get; init; }
    public bool IsClosed { get; init; }

    public Member Sender { get; init; } = null!;
    public Game OfferGame { get; init; } = null!;
    public Game ReceiveGame { get; init; } = null!;
}
