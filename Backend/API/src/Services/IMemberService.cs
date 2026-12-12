namespace Backend.Services;

using DTOs;

public interface IMemberService
{
    public Task<MemberResponse> AddMember(MemberRequest memberRequest);

}
