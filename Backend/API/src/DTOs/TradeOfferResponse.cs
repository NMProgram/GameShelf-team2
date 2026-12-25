namespace Backend.DTOs;

public record TradeOfferResponse
{
    public required Guid ID { get; init; }
    public required MemberResponse Sender { get; init; }
    public required GameResponse OfferGame { get; init; }
    public required GameResponse ReceiveGame { get; init; }
    public required DateTimeOffset TimeOffered { get; init; }
    public required bool IsClosed { get; init; }
}
