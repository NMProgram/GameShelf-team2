namespace Testing;

using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Models;
using Backend.Repos;
using Backend.Services;

using Bogoware.Monads;

using Moq;

public class GameServiceTests
{
    private readonly Mock<IRepository<Game>> _games = new();
    private readonly Mock<IRepository<Genre>> _genres = new();

    [Theory]
    [InlineData("Test")]
    public async Task FindByName_FoundMatch_ReturnsResponse(string exp)
    {
        // Setup
        Game game = new Game() { Name = exp };

        _games.Setup(g => g.FirstAsync(g => g.Name.ToLower().Equals(exp.ToLower()), g => g.Genres)).ReturnsAsync(game);
        _games.Setup(g => g.SaveAsync());

        // Given
        GameService service = new GameService(_games.Object, _genres.Object);

        // When
        Result<GameResponse> response = await service.FindByName(exp);

        // Then
        Assert.True(response.IsSuccess);
        Assert.NotNull(response.Value);
        Assert.Equal(game.Name, response.Value.Name);
    }

    [Fact]
    public async Task FindByName_NoMatch_ThrowsNotFoundException()
    {
        // Setup
        _games.Setup(g => g.FirstAsync(_ => false)).ReturnsAsync(It.IsAny<Game>());

        // Given
        GameService service = new GameService(_games.Object, _genres.Object);

        // When
        Result<GameResponse> result = await service.FindByName(It.IsAny<string>());

        // Then
        Assert.True(result.IsFailure);
        Assert.NotNull(result.Error);
    }

    [Fact]
    public async Task DeleteByName_Found_ReturnsTrue()
    {
        // Setup
        string name = "Lorem ipsum";
        Game game = new Game { Name = name };
        _games.Setup(g => g.FirstAsync(g => g.Name.ToLower().Equals(name.ToLower()))).ReturnsAsync(game);

        // Given
        GameService service = new GameService(_games.Object, _genres.Object);

        // When
        bool success = await service.DeleteByName(name);

        // Then
        Assert.True(success);
        _games.Verify(g => g.SaveAsync(), Times.Once());
    }

    [Fact]
    public async Task DeleteByName_NotFound_ReturnsFalse()
    {
        // Setup
        string name = "Nothing";
        _games.Setup(g => g.FirstAsync(g => g.Name.ToLower().Equals(name.ToLower()))).ReturnsAsync((Game?)null);

        // Given
        GameService service = new GameService(_games.Object, _genres.Object);

        // When
        bool success = await service.DeleteByName(name);

        // Then
        Assert.False(success);
        _games.Verify(g => g.SaveAsync(), Times.Never());
    }

    [Fact]
    public async Task UpdateGame_Found_ReturnsSuccessWithUpdatedGame()
    {
        // Setup
        Game game = GameFactory.TresZap;
        GameRequest req = new GameRequest { Name = game.Name };
        string name = req.Name;
        _games.Setup(mock => mock.FirstAsync(g => g.Name.ToLower().Equals(name.ToLower())))
            .ReturnsAsync(game)
            .Verifiable();
        
        _genres.Setup(mock => mock.ManyAsync(g => req.Genres.Contains(g.Name))).ReturnsAsync([]);

        // Given
        GameService service = new GameService(_games.Object, _genres.Object);

        // When
        Result<GameResponse> result = await service.UpdateGame(req);

        // Then
        _games.Verify();
        _games.Verify(g => g.SaveAsync(), Times.Once());
        Assert.True(result.IsSuccess);
    }

    [Fact]
    public async Task UpdateGame_NotFound_ReturnsFailure()
    {
        // Setup
        string name = "Nothing";
        _games.Setup(g => g.FirstAsync(g => g.Name.ToLower().Equals(name.ToLower()))).ReturnsAsync(default(Game));

        // Given
        GameService service = new GameService(_games.Object, _genres.Object);

        // When
        Result<GameResponse> result = await service.UpdateGame(new GameRequest());

        // Then
        Assert.False(result.IsSuccess);
        _games.Verify(g => g.SaveAsync(), Times.Never());
    }
}
