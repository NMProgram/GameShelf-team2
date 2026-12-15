namespace Backend.Services;

using DTOs;

public interface IMemberService
{
    public Task<MemberResponse?> Register(MemberRequest memberRequest);
    public Task<ICollection<MemberResponse>> GetAllMembers();
    public Task<MemberResponse?> GetMemberByEmail(string email);

    public Task<MemberResponse?> Login(LoginRequest loginRequest);

}
