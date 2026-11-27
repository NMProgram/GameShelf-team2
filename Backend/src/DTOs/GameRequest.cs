namespace Backend.DTOs;

using System.ComponentModel;
using System.ComponentModel.DataAnnotations;

using Models;

using Validation;

public record GameRequest : IValidatableObject
{
    [Required]
    [MaxLength(30)]
    public string Name { get; init; } = string.Empty;

    [Required]
    [MaxLength(256)]
    public string Publisher { get; init; } = string.Empty;

    [ReleaseYear(Min = 1900)]
    public int ReleaseYear { get; init; }

    [MinLength(1, ErrorMessage = "At least one Genre must be provided.")]
    public ICollection<Guid> Genres { get; init; } = [];

    [AtLeast(1)]
    [DisplayName("Minimum player count")]
    public int MinPlayers { get; init; }

    [AtLeast(2)]
    [DisplayName("Maximum player count")]
    public int MaxPlayers { get; init; }

    [MaxLength(1000)]
    public string? Description { get; init; }

    public string? ImageURL { get; init; }

    public IEnumerable<ValidationResult> Validate(ValidationContext _)
    {
        if (MinPlayers > MaxPlayers)
        {
            yield return new ValidationResult(
                "The minimum players cannot exceed the maximum players.",
                [nameof(Game.MinPlayers), nameof(Game.MaxPlayers)]
            );
        }
    }
}
