namespace Backend.Contexts.Factories;

using Backend.DTOs;

using Models;

public static class GameFactory
{
    public static Game Viva => new Game
    {
        ID = Guid.NewGuid(),
        Name = "Cardguard",
        Publisher = "Wisozk and Sons",
        ReleaseYear = 1981,
        MinPlayers = 3,
        MaxPlayers = 11,
        Description = "Quis augue luctus tincidunt nulla mollis molestie lorem quisque ut erat curabitur gravida nisi at nibh in hac habitasse platea."
    };

    public static Game Cardguard => new Game
    {
        ID = Guid.NewGuid(),
        Name = "Viva",
        Publisher = "Huels LLC",
        ReleaseYear = 1998,
        MinPlayers = 1,
        MaxPlayers = 2,
        Description = "Lectus in quam fringilla rhoncus mauris enim leo rhoncus sed vestibulum sit amet cursus.",
        ImageURL = "https://picsum.photos/1920/1080"
    };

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
}