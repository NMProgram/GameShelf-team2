namespace Backend.DTOs;

using System.ComponentModel.DataAnnotations;

public record GameRequest : IValidatableObject
{
    [Required]
    [MaxLength(30)]
    public string Name { get; } = "";

    [Required]
    [MaxLength(256)]
    public string Publisher { get; } = "";

    [Required]
    public int ReleaseYear { get; }

    [Required]
    [MinLength(1)]
    public GenreResponse[] Genres { get; } = [];

    [Required]
    public int MinPlayers { get; }

    [Required]
    public int MaxPlayers { get; }

    [MaxLength(1000)]
    public string? Description { get; }

    public string? ImageURL { get; }

    public IEnumerable<ValidationResult> Validate(ValidationContext _)
    {
        if (MinPlayers > MaxPlayers)
        {
            yield return new ValidationResult(
                $"The minimum number of players must be less than the maximum.",
                [nameof(MinPlayers), nameof(MaxPlayers)]
            );
        }

        int currentYear = DateTime.Today.Year;
        if (ReleaseYear < 0 || ReleaseYear > currentYear)
        {
            yield return new ValidationResult(
                $"The release year must be between 0 and {currentYear}.",
                [nameof(ReleaseYear)]
            );
        }
    }
}