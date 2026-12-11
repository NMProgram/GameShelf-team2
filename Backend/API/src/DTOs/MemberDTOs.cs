namespace Backend.DTOs;

using System.ComponentModel.DataAnnotations;

public record MemberRequest
{
    [MinLength(1)]
    [MaxLength(32)]
    [Required]
    public string Name { get; init; } = string.Empty;

    [MinLength(1)]
    [MaxLength(50)]
    [Required]
    public string Email { get; init; } = string.Empty;

    [MinLength(8)]
    [MaxLength(50)]
    [Required]
    public string Password { get; init; } = string.Empty;
}

public record MemberResponse
{
    public string Name { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
}

