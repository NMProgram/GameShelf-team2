namespace Backend.Contexts.Factories;

using Backend.DTOs;

using Models;

public static class GameConverter
{
    public static GameResponse ToResponse(Game game) => new GameResponse
    {
        Name = game.Name,
        Publisher = game.Publisher,
        ReleaseYear = game.ReleaseYear,
        Genres = game.Genres.Select(genre => new GenreResponse() { Name = genre.Name }).ToArray(),
        MinPlayers = game.MinPlayers,
        MaxPlayers = game.MaxPlayers,
        Description = game.Description,
        ImageURL = game.ImageURL
    };

    public static Game FromRequest(GameRequest req, ICollection<Genre> genres) => new Game
    {
        Name = req.Name,
        Publisher = req.Publisher,
        ReleaseYear = req.ReleaseYear,
        MinPlayers = req.MinPlayers,
        MaxPlayers = req.MaxPlayers,
        Description = req.Description,
        ImageURL = req.ImageURL,
        Genres = genres
    };
}
