namespace Backend.Models;

public class Genre
{
    public Guid ID { get; init; } = Guid.NewGuid();
    public string Name { get; init; } = string.Empty;

    public List<Game> Games { get; } = [];
    public List<GameGenre> GameGenres { get; } = [];
}
