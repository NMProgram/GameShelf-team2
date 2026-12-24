namespace Testing;

using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Models;
using Backend.Repos;
using Backend.Services;

using Bogoware.Monads;

using Moq;

public class TradeOfferServiceTests
{
    private readonly Mock<IRepository<TradeOffer>> _mock = new Mock<IRepository<TradeOffer>>();

    [Fact]
    public async Task GetAll_Any_ReturnsAllOffers()
    {
        // Setup
        TradeOffer[] offers = [
            new TradeOffer { Sender = MemberFactory.Anna, OfferGame = GameFactory.Cardguard, ReceiveGame = GameFactory.Viva, TimeOffered = DateTimeOffset.MaxValue },
            new TradeOffer { Sender = MemberFactory.John, OfferGame = GameFactory.TresZap, ReceiveGame = GameFactory.Cardguard, TimeOffered = DateTimeOffset.MinValue}
        ];
        _mock.Setup(r => r.ManyAsync(_ => true, t => t.Sender, t => t.OfferGame, t => t.ReceiveGame)).ReturnsAsync(offers);

        // Given
        TradeOfferService service = new TradeOfferService(_mock.Object);

        // When
        ICollection<TradeOfferResponse> foundOffers = await service.GetAll();

        // Then
        Assert.Equal(offers.Select(TradeConverter.ToOfferResponse).ToArray(), foundOffers);
    }

    [Fact]
    public async Task GetAll_Nothing_ReturnsEmptyArray()
    {
        // Setup
        _mock.Setup(r => r.ManyAsync(_ => true, t => t.Sender, t => t.OfferGame, t => t.ReceiveGame)).ReturnsAsync([]);

        // Given
        TradeOfferService service = new TradeOfferService(_mock.Object);

        // When
        ICollection<TradeOfferResponse> foundOffers = await service.GetAll();

        // Then
        Assert.Empty(foundOffers);
    }

    [Fact]
    public async Task GetByID_Found_ReturnsSuccessWithOffer()
    {
        // Setup
        TradeOffer offer = TradeOfferFactory.TresZapToViva;
        Guid id = offer.ID;

        _mock.Setup(r => r.FirstAsync(o => o.ID == id, t => t.Sender, t => t.OfferGame, t => t.ReceiveGame))
            .ReturnsAsync(offer)
            .Verifiable();

        // Given
        TradeOfferService service = new TradeOfferService(_mock.Object);

        // When
        Result<TradeOfferResponse> result = await service.GetByID(offer.ID);

        // Then
        _mock.Verify();
        Assert.True(result.IsSuccess);
        Assert.Equal(TradeConverter.ToOfferResponse(offer), result.Value);
    }

    [Fact]
    public async Task GetByID_NotFound_ReturnsFailure()
    {
        // Setup
        Guid id = default;
        _mock.Setup(r => r.FirstAsync(o => o.ID == id, t => t.Sender, t => t.OfferGame, t => t.ReceiveGame))
            .ReturnsAsync(default(TradeOffer))
            .Verifiable();

        // Given
        TradeOfferService service = new TradeOfferService(_mock.Object);

        // When
        Result<TradeOfferResponse> result = await service.GetByID(id);

        // Then
        _mock.Verify();
        Assert.False(result.IsSuccess);
    }
}
