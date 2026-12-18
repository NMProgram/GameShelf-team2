namespace Backend.DTOs;

public record TradeOfferResponse
{
    public required GameResponse OfferGame { get; init; }
    public required GameResponse ReceiveGame { get; init; }
    public required DateTimeOffset TimeOffered { get; init; }
}
