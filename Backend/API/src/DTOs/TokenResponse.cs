namespace Backend.DTOs;

public record TokenResponse
{
    public required string Token { get; init; }
    public required MemberResponse Member { get; init; }
}
