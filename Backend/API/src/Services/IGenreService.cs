namespace Backend.Services;

using DTOs;

public interface IGenreService
{
    Task<ICollection<GenreResponse>> GetAllGenres();
}
