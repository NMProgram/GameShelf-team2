namespace Backend.Models;

public class Game
{
    public Guid ID { get; init; } = Guid.NewGuid();
    public string Name { get; set; } = string.Empty;
    public string Publisher { get; set; } = string.Empty;
    public int ReleaseYear { get; set; } = DateOnly.MinValue.Year;
    public int MinPlayers { get; set; } = 0;
    public int MaxPlayers { get; set; } = 1;
    public string? Description { get; set; }

    public ICollection<Genre> Genres { get; init; } = [];
    public ICollection<GameGenre> GameGenres { get; init; } = [];
}
