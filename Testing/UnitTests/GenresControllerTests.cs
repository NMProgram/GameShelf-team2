using Backend.Contexts.Factories;
using Backend.Controllers;
using Backend.DTOs;
using Backend.Services;

using Microsoft.AspNetCore.Mvc;

using Moq;

namespace Testing;

public class GenresControllerTests
{
    private readonly Mock<IGenreService> _genres = new();

    public async Task GetAllGenres_Any_ReturnsOKWithExpectedGenres()
    {
        // Setup
        GenreResponse[] responses = [GenreConverter.ToResponse(GenreFactory.Action), GenreConverter.ToResponse(GenreFactory.Family)];
        _genres.Setup(g => g.GetAllGenres()).ReturnsAsync(responses);

        // Given
        GenresController ctr = new(_genres.Object);

        // When
        ActionResult<ICollection<GenreResponse>> response = await ctr.GetAllGenres();

        // Then
        OkObjectResult ok = Assert.IsType<OkObjectResult>(response.Result);
        Assert.Equal(responses, ok.Value);
    }

    public async Task GetAllGenres_None_ReturnsNotFound()
    {
        // Setup
        _genres.Setup(g => g.GetAllGenres()).ReturnsAsync([]);

        // Given
        GenresController ctr = new(_genres.Object);

        // When
        ActionResult<ICollection<GenreResponse>> response = await ctr.GetAllGenres();

        // Then
        NotFoundResult result = Assert.IsType<NotFoundResult>(response.Result);
    }
}
