namespace Backend.Models;

public class Game
{
    public Guid ID { get; init; } = Guid.NewGuid();
    public string Name { get; init; } = string.Empty;
    public string Publisher { get; init; } = string.Empty;
    public int ReleaseYear { get; init; } = DateOnly.MinValue.Year;
    public int MinPlayers { get; init; } = 0;
    public int MaxPlayers { get; init; } = 1;
    public string? Description { get; init; }
    public string? ImageURL { get; init; }

    public ICollection<Genre> Genres { get; init; } = [];
    public ICollection<GameGenre> GameGenres { get; init; } = [];
}
