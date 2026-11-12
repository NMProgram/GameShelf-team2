using Backend.DTOs;
using Backend.Models;
using Backend.Services;
using Testing.Stubs;

namespace Testing;

public class GameServiceTests
{
    [Fact]
    public async Task FindByName_ExactMatch_ReturnsResponse()
    {
        // Given
        string exp = "Test";
        TestRepository<Game> repo = new TestRepository<Game>(new Game() { Name = exp });
        GameService service = new GameService(repo);
        // When
        GameResponse? act = await service.FindByName(exp);
        // Then
        Assert.NotNull(act);
        Assert.Equal(exp, act.Name);
    }
}
