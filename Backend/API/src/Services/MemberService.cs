namespace Backend.Services;

using Backend.Contexts.Factories;
using Backend.Repos;

using DTOs;

using Microsoft.AspNetCore.Identity;

using Models;
public class MemberService : IMemberService
{
    private readonly IRepository<Member> _repo;
    private readonly IPasswordHasher<Member> _hasher;

    public MemberService(IRepository<Member> repo, IPasswordHasher<Member> hasher)
    {
        _repo = repo;
        _hasher = hasher;
    }

    public async Task<MemberResponse?> AddMember(MemberRequest memberRequest)
    {
        if (await GetMemberByEmail(memberRequest.Email) is not null) return null;
        Member member = new Member() { Name = memberRequest.Name, Email = memberRequest.Email, Password = memberRequest.Password };
        member.Password = _hasher.HashPassword(member, memberRequest.Password);

        _repo.Add(member);
        await _repo.SaveAsync();
        return new MemberResponse { Name = memberRequest.Name, Email = memberRequest.Email };
    }

    public async Task<ICollection<MemberResponse>> GetAllMembers()
    {
        ICollection<Member> members = await _repo.ManyAsync(_ => true);
        return members.Select(m => MemberConverter.ToResponse(m)).ToArray();
    }

    public async Task<MemberResponse?> GetMemberByEmail(string email)
    {
        Member? member = await _repo.FirstAsync(m => m.Email == email);
        if (member is not null) return MemberConverter.ToResponse(member);
        return null;
    }

    public async Task<MemberResponse?> Login(LoginRequest loginRequest)
    {
        Member? member = await _repo.FirstAsync(m => m.Email == loginRequest.Email);
        if (member is null) return null;
        if (loginRequest.Password is null) return null;
        var result = _hasher.VerifyHashedPassword(member, member.Password, loginRequest.Password);
        if (result == PasswordVerificationResult.Failed) return null;
        return MemberConverter.ToResponse(member);
    }

}
