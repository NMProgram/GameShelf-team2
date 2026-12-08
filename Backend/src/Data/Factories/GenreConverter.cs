namespace Backend.Contexts.Factories;

using DTOs;

using Models;

public static class GenreConverter
{
    public static GenreResponse ToResponse(Genre genre) => new GenreResponse
    {
        Name = genre.Name
    };
}
