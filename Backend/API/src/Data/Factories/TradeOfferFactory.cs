namespace Backend.Contexts.Factories;

using Models;

public static class TradeOfferFactory
{
    public static readonly TradeOffer VivaToCardguard = new TradeOffer
    {
        SenderID = MemberFactory.John.ID,
        OfferGameID = GameFactory.Viva.ID,
        ReceiveGameID = GameFactory.Cardguard.ID,
        Sender = MemberFactory.John,
        OfferGame = GameFactory.Viva,
        ReceiveGame = GameFactory.Cardguard,
        TimeOffered = new DateTime(2025, 01, 01, 0, 0, 0, DateTimeKind.Utc),
        IsClosed = false
    };

    public static readonly TradeOffer TresZapToViva = new TradeOffer
    {
        SenderID = MemberFactory.Anna.ID,
        OfferGameID = GameFactory.TresZap.ID,
        ReceiveGameID = GameFactory.Viva.ID,
        Sender = MemberFactory.Anna,
        OfferGame = GameFactory.TresZap,
        ReceiveGame = GameFactory.Viva,
        TimeOffered = new DateTime(2025, 07, 15, 0, 30, 0, DateTimeKind.Utc),
        IsClosed = true
    };
}
