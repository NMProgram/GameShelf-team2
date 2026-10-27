namespace Backend.Models;

public class Game
{
    public Guid ID { get; init; }
    public required string Name { get; init; }
    public required string Publisher { get; init; }
    public DateTime ReleaseDate { get; init; }
    public int MinPlayers { get; init; }
    public int MaxPlayers { get; init; }
    public string? Description { get; init; }
    public byte[]? Image { get; init; }
}