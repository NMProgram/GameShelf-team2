namespace Backend.DTOs;

public record MemberRequest
{
    public required string Name {get; init;}
    public required string Email {get; init;}
    public required string Password {get; init;}
}

public record MemberResponse
{
    public required string Name {get; init;}
    public required string Email {get; init;}
}