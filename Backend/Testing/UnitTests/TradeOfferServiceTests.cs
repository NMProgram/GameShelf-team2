namespace Testing;

using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Models;
using Backend.Repos;
using Backend.Services;

using Moq;

public class TradeOfferServiceTests
{
    private readonly Mock<IRepository<TradeOffer>> _mock = new Mock<IRepository<TradeOffer>>();

    [Fact]
    public async Task GetAll_Any_ReturnsAllOffers()
    {
        // Setup
        TradeOffer[] offers = [
            new TradeOffer { OfferGame = GameFactory.Cardguard, ReceiveGame = GameFactory.Viva, TimeOffered = DateTimeOffset.MaxValue },
            new TradeOffer { OfferGame = GameFactory.TresZap, ReceiveGame = GameFactory.Cardguard, TimeOffered = DateTimeOffset.MinValue}
        ];
        _mock.Setup(r => r.ManyAsync(_ => true)).ReturnsAsync(offers);

        // Given
        TradeOfferService service = new TradeOfferService(_mock.Object);

        // When
        ICollection<TradeOfferResponse> foundOffers = await service.GetAll();

        // Then
        Assert.Equal(offers.Select(TradeConverter.ToOfferResponse), foundOffers);
    }

    [Fact]
    public async Task GetAll_Nothing_ReturnsEmptyArray()
    {
        // Setup
        _mock.Setup(r => r.ManyAsync(_ => true)).ReturnsAsync([]);

        // Given
        TradeOfferService service = new TradeOfferService(_mock.Object);

        // When
        ICollection<TradeOfferResponse> foundOffers = await service.GetAll();

        // Then
        Assert.Empty(foundOffers);
    }
}
