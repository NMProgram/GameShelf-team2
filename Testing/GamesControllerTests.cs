using Backend.DTOs;
using Backend.Services;
using Moq;
using Backend.Controllers;
using Microsoft.AspNetCore.Mvc;


namespace Testing;

public class GamesControllerTests
{
    [Fact]
    public async Task FindByName_WhenFound_ReturnsOKResultWithGame()
    {
        // Setup
        GameResponse exp = new GameResponse() { Name = "Name" };
        var mock = new Mock<IGameService>();
        mock.Setup(s => s.FindByName(exp.Name)).ReturnsAsync(exp);
        // Given
        GamesController ctr = new GamesController(mock.Object);
        // When
        ActionResult<GameResponse?> response = await ctr.FindByName(exp.Name);
        OkObjectResult? result = response.Result as OkObjectResult;
        // Then
        Assert.IsType<OkObjectResult>(result);
        Assert.NotNull(result.Value);
        Assert.Equal(exp, result.Value);
        mock.VerifyAll();
    }

    [Fact]
    public async Task FindByName_WhenNotFound_ReturnsNotFoundResult()
    {
        // Setup
        var mock = new Mock<IGameService>();
        mock.Setup(s => s.FindByName(string.Empty)).ReturnsAsync(default(GameResponse));
        // Given
        GamesController ctr = new GamesController(mock.Object);
        // When
        ActionResult<GameResponse?> response = await ctr.FindByName(string.Empty);
        // Then
        Assert.IsType<NotFoundResult>(response.Result);
        mock.VerifyAll();
    }
}