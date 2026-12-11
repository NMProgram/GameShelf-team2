namespace Testing;

using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Models;
using Backend.Repos;
using Backend.Services;

using Moq;

public class GenreServiceTests
{
    private readonly Mock<IRepository<Genre>> _genres = new();

    public async Task GetAllGenres_ReturnsExpectedGenres()
    {
        // Setup
        Genre[] genres = [GenreFactory.Action, GenreFactory.Family];
        _genres.Setup(g => g.ManyAsync(_ => true, g => g.Games)).ReturnsAsync(genres);

        // Given
        GenreService service = new(_genres.Object);

        // When
        ICollection<GenreResponse> response = await service.GetAllGenres();
        IEnumerable<string> expNames = genres.Select(g => g.Name);
        IEnumerable<string> actNames = response.Select(g => g.Name);

        // Then
        Assert.Equal(expNames, actNames);
    }
}
