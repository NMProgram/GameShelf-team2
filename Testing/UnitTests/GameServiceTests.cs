namespace Testing;

using Backend.DTOs;
using Backend.Exceptions;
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
}
