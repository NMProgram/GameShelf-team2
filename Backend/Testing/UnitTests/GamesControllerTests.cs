namespace Testing;

using Backend.Contexts.Factories;
using Backend.Controllers;
using Backend.DTOs;
using Backend.Services;

using Bogoware.Monads;

using Microsoft.AspNetCore.Mvc;

using Moq;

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
        IActionResult response = await ctr.FindByName(expResponse.Name);

        // Then
        OkObjectResult result = Assert.IsType<OkObjectResult>(response);
        Assert.Equal(expResponse, result.Value);
    }

    [Fact]
    public async Task FindAll_NotFound_ReturnsNoContent()
    {
        // Setup
        _service.Setup(s => s.GetAllGames()).ReturnsAsync([]);

        // Given
        GamesController ctr = new GamesController(_service.Object);

        // When
        IActionResult result = await ctr.FindAll();

        // Then
        Assert.IsType<NoContentResult>(result);
    }

    [Fact]
    public async Task FindAll_Any_ReturnsOkWithGames()
    {
        // Setup
        GameResponse[] games = [
            GameConverter.ToResponse(GameFactory.Viva),
            GameConverter.ToResponse(GameFactory.Cardguard)
        ];
        _service.Setup(s => s.GetAllGames()).ReturnsAsync(games);

        // Given
        GamesController ctr = new GamesController(_service.Object);

        // When
        IActionResult result = await ctr.FindAll();

        // Then
        OkObjectResult response = Assert.IsType<OkObjectResult>(result);
        Assert.Equal(games, response.Value);
    }

    [Fact]
    public async Task FindByName_NotFound_ReturnsNotFoundWithError()
    {
        // Setup
        string name = "lorem ipsum";
        string error = "Some error";
        _service.Setup(s => s.FindByName(name)).ReturnsAsync(Result.Failure<GameResponse>(error));

        // Given
        GamesController ctr = new GamesController(_service.Object);

        // When
        IActionResult result = await ctr.FindByName(name);

        // Then
        NotFoundObjectResult response = Assert.IsType<NotFoundObjectResult>(result);
        Assert.Equal(error, response.Value);
    }

    [Fact]
    public async Task DeleteByName_Found_ReturnsNoContent()
    {
        // Setup
        string name = "Exists";
        _service.Setup(s => s.DeleteByName(name)).ReturnsAsync(true);

        // Given
        GamesController ctr = new GamesController(_service.Object);

        // When
        IActionResult result = await ctr.DeleteByName(name);

        // Then
        Assert.IsType<NoContentResult>(result);
    }

    [Fact]
    public async Task DeleteByName_NotFound_ReturnsNotFoundWithError()
    {
        // Setup
        string name = "Does not exist";
        _service.Setup(s => s.DeleteByName(name)).ReturnsAsync(false);

        // Given
        GamesController ctr = new GamesController(_service.Object);

        // When
        IActionResult result = await ctr.DeleteByName(name);

        // Then
        Assert.IsType<NotFoundObjectResult>(result);
    }
}
