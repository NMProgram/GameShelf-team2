namespace Backend.Contexts.Factories;

using Backend.DTOs;

using Models;

public static class TradeConverter
{
    public static TradeOfferResponse ToOfferResponse(TradeOffer offer) => new TradeOfferResponse
    {
        OfferGame = GameConverter.ToResponse(offer.OfferGame),
        ReceiveGame = GameConverter.ToResponse(offer.ReceiveGame),
        TimeOffered = offer.TimeOffered
    };
}

public static class TradeOfferFactory
{
    public static TradeOffer VivaToCardguard => new TradeOffer
    {
        OfferGame = GameFactory.Viva,
        ReceiveGame = GameFactory.Cardguard,
        TimeOffered = new DateTime(2025, 01, 01, 0, 0, 0, DateTimeKind.Utc)
    };

    public static TradeOffer TresZapToViva => new TradeOffer
    {
        OfferGame = GameFactory.TresZap,
        ReceiveGame = GameFactory.Viva,
        TimeOffered = new DateTime(2025, 07, 15, 0, 30, 0, DateTimeKind.Utc)
    };
}
