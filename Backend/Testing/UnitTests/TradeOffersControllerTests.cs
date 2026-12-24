namespace Testing;

using Backend.Contexts.Factories;
using Backend.Controllers;
using Backend.DTOs;
using Backend.Services;

using Bogoware.Monads;

using Microsoft.AspNetCore.Mvc;

using Moq;

public class TradeOffersControllerTests
{
    private readonly Mock<ITradeOfferService> _mock = new Mock<ITradeOfferService>();

    [Fact]
    public async Task GetAll_AnyOffer_ReturnsOk()
    {
        // Setup
        TradeOfferResponse[] offers = [
            TradeConverter.ToOfferResponse(TradeOfferFactory.VivaToCardguard),
            TradeConverter.ToOfferResponse(TradeOfferFactory.TresZapToViva)
        ];
        _mock.Setup(s => s.GetAll()).ReturnsAsync(offers);

        // Given
        TradeOffersController ctr = new TradeOffersController(_mock.Object);

        // When
        IActionResult result = await ctr.GetAll();

        // Then
        OkObjectResult response = Assert.IsType<OkObjectResult>(result);
        Assert.Equal(offers, response.Value);
    }

    [Fact]
    public async Task GetAll_NoOffers_ReturnsNoContent()
    {
        // Setup
        _mock.Setup(s => s.GetAll()).ReturnsAsync([]);

        // Given
        TradeOffersController ctr = new TradeOffersController(_mock.Object);

        // When
        IActionResult result = await ctr.GetAll();

        // Then
        Assert.IsType<NoContentResult>(result);
    }

    [Fact]
    public async Task GetByID_Found_ReturnsOK()
    {
        // Setup
        TradeOfferResponse response = TradeConverter.ToOfferResponse(TradeOfferFactory.TresZapToViva);
        _mock.Setup(s => s.GetByID(response.ID)).ReturnsAsync(response);

        // Given
        TradeOffersController ctr = new TradeOffersController(_mock.Object);

        // When
        IActionResult result = await ctr.GetByID(response.ID);

        // Then
        Assert.IsType<OkObjectResult>(result);
    }

    [Fact]
    public async Task GetByID_NotFound_ReturnsNotFoundWithError()
    {
        // Setup
        Error err = new LogicError("Error");
        _mock.Setup(s => s.GetByID(It.IsAny<Guid>()))
            .ReturnsAsync(Result.Failure<TradeOfferResponse>(err))
            .Verifiable();

        // Given
        TradeOffersController ctr = new TradeOffersController(_mock.Object);

        // When
        IActionResult result = await ctr.GetByID(default);

        // Then
        _mock.Verify();
        var response = Assert.IsType<NotFoundObjectResult>(result);
        Assert.Equal(err, response.Value);
    }
}
