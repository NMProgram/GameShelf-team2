namespace Testing;

using Backend.Contexts.Factories;
using Backend.Controllers;
using Backend.DTOs;
using Backend.Models;
using Backend.Services;

using Bogoware.Monads;

using Microsoft.AspNetCore.Mvc;

using Moq;

public class GamesControllerTests
{
    private readonly Mock<IGameService> _service = new();

    [Fact]
    public async Task FindByName_ReturnsOKResultWithGame()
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
        Error error = new LogicError("Some error");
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

    [Fact]
    public async Task Update_NotFound_ReturnsCreated()
    {
        // Setup
        Game game = new Game { Name = "Does not exist" };
        GameRequest req = new GameRequest() { Name = game.Name };
        _service.Setup(s => s.FindByName(req.Name))
            .ReturnsAsync(Result.Failure<GameResponse>("Not found"))
            .Verifiable();

        _service.Setup(s => s.AddGame(req))
            .ReturnsAsync(GameConverter.ToResponse(game))
            .Verifiable();

        // Given
        GamesController ctr = new GamesController(_service.Object);

        // When
        IActionResult result = await ctr.Update(req.Name, req);

        // Then
        Assert.IsType<CreatedAtActionResult>(result);
        _service.Verify();
        _service.Verify(s => s.UpdateGame(req), Times.Never());
    }

    [Fact]
    public async Task Update_Found_ReturnsOK()
    {
        // Setup
        Game game = new Game { Name = "Exists" };
        GameRequest req = new GameRequest() { Name = game.Name };
        GameResponse response = GameConverter.ToResponse(game);

        _service.Setup(s => s.FindByName(req.Name))
            .ReturnsAsync(response)
            .Verifiable();
    
        _service.Setup(s => s.UpdateGame(req))
            .ReturnsAsync(response)
            .Verifiable();

        // Given
        GamesController ctr = new GamesController(_service.Object);

        // When
        IActionResult result = await ctr.Update(game.Name, req);

        // Then
        Assert.IsType<OkObjectResult>(result);
        _service.Verify();
        _service.Verify(s => s.UpdateGame(req), Times.Once());
    }
}
