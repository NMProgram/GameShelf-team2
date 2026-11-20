namespace Backend.DTOs;

public record MemberRequest(string Name, string Email, string Password);

public record MemberResponse(string Name, string Email);
