namespace Backend.Models;

public class GameGenre
{
    public required Guid GameID { get; init; }
    public required Guid GenreID { get; init; }

    public Game Game { get; init; } = null!;
    public Genre Genre { get; init; } = null!;
}
