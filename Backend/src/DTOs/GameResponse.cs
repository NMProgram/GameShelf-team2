namespace Backend.DTOs;

public record GameResponse
{
    public string Name { get; init; } = "";
    public string Publisher { get; init; } = "";
    public int ReleaseYear { get; init; }
    public GenreResponse[] Genres { get; init; } = [];
    public int MinPlayers { get; init; }
    public int MaxPlayers { get; init; }
    public string? Description { get; init; }
    public string? ImageURL { get; init; }
}
