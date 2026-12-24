namespace Backend.Contexts.Factories;

using Backend.DTOs;

using Models;

public static class TradeConverter
{
    public static TradeOfferResponse ToOfferResponse(TradeOffer offer) => new TradeOfferResponse
    {
        ID = offer.ID,
        Sender = MemberConverter.ToResponse(offer.Sender),
        OfferGame = GameConverter.ToResponse(offer.OfferGame),
        ReceiveGame = GameConverter.ToResponse(offer.ReceiveGame),
        TimeOffered = offer.TimeOffered,
        IsClosed = offer.IsClosed
    };
}
