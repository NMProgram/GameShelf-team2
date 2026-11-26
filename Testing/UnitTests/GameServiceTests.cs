using Backend.DTOs;
using Backend.Exceptions;
using Backend.Models;
using Backend.Services;
using Testing.Stubs;

namespace Testing;

public class GameServiceTests
{
    [Theory]
    [InlineData("Test", "Test")] // same case
    [InlineData("Test", "tESt")] // different case
    public async Task FindByName_FoundMatch_ReturnsResponse(string exp, string act)
    {
        // Given
        TestRepository<Game> repo = new TestRepository<Game>(
            new Game() { Name = act },
            new Game()
        );
        GameService service = new GameService(repo);
        // When
        GameResponse? response = await service.FindByName(exp);
        // Then
        Assert.NotNull(response);
        Assert.Equal(exp, response.Name, ignoreCase: true);
    }

    [Theory]
    [InlineData("Test1", "Test2")]
    [InlineData("Test2", "")]
    [InlineData("  ", "")]
    [InlineData(null, "Any")]
    public async Task FindByName_NoMatch_ThrowsNotFoundException(string? exp, string act)
    {
        // Given
        TestRepository<Game> repo = new TestRepository<Game>(new Game() { Name = act });
        GameService service = new GameService(repo);
        // When
        async Task Find() => await service.FindByName(exp);
        // Then
        await Assert.ThrowsAsync<NotFoundException>(Find);
    }
}
