using Backend.Controllers;
using Backend.DTOs;
using Backend.Services;

using Microsoft.AspNetCore.Mvc;

using Moq;


namespace Testing;

public class GamesControllerTests
{
    private readonly Mock<IGameService> _service = new();

    [Fact]
    public async Task FindByName_WhenFound_ReturnsOKResultWithGame()
    {
        // Setup
        GameResponse expResponse = new GameResponse() { Name = "ValidName" };
        _service.Setup(s => s.FindByName(expResponse.Name)).ReturnsAsync(expResponse);

        // Given
        GamesController ctr = new GamesController(_service.Object);

        // When
        ActionResult<GameResponse> response = await ctr.FindByName(expResponse.Name);

        // Then
        OkObjectResult result = Assert.IsType<OkObjectResult>(response.Result);
        Assert.Equal(expResponse, result.Value);
    }
}
