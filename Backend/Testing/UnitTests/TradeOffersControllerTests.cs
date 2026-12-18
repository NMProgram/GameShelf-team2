namespace Testing;

using Backend.Contexts.Factories;
using Backend.Controllers;
using Backend.DTOs;
using Backend.Services;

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
}
