using Backend.DTOs;
using Backend.Services;
using Moq;
using Backend.Controllers;
using Microsoft.AspNetCore.Mvc;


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
        response = Assert.IsType<OkObjectResult>(response);
        Assert.Equal(expResponse, response.Value);
    }
}