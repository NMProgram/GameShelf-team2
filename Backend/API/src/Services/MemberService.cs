namespace Backend.Services;

using Backend.Repos;

using DTOs;

using Models;

public class MemberService(IRepository<Member> repo) : IMemberService
{

    public async Task<MemberResponse> AddMember(MemberRequest memberRequest)
    {
        repo.Add(new Member() { Name = memberRequest.Name, Email = memberRequest.Email, Password = memberRequest.Password });
        await repo.SaveAsync();
        return new MemberResponse { Name = memberRequest.Name, Email = memberRequest.Email };
    }

}
