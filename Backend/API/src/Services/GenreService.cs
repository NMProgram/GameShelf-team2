namespace Backend.Services;

using DTOs;

using Models;

using Repos;

using static Contexts.Factories.GenreConverter;

public class GenreService : IGenreService
{
    private readonly IRepository<Genre> _genres;

    public GenreService(IRepository<Genre> genres)
    {
        _genres = genres;
    }

    public async Task<ICollection<GenreResponse>> GetAllGenres()
    {
        ICollection<Genre> genres = await _genres.ManyAsync(_ => true, g => g.Games);
        return genres.Select(ToResponse).ToArray();
    }
}
