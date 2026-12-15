namespace Backend.Contexts.Factories;

using Backend.DTOs;

using Models;

public static class MemberConverter
{
    public static MemberResponse ToResponse(Member member) => new MemberResponse
    {
        Name = member.Name,
        Email = member.Email,
        Role = RoleConverter.ToResponse(member.Role)
    };

    public static Member FromRequest(MemberRequest req) => new Member
    {
        Name = req.Name,
        Password = req.Password,
        Email = req.Email,
        Role = new Role { Name = "Member" },
    };
}
