namespace Backend.Services;

using Backend.Contexts.Factories;
using Backend.Repos;
using Backend.Security;

using DTOs;

using Microsoft.AspNetCore.Identity;

using Models;
public class MemberService : IMemberService
{
    private readonly IRepository<Member> _repo;
    private readonly IPasswordHasher<Member> _hasher;
    private readonly ITokenService _tokens;

    public MemberService(IRepository<Member> repo, IPasswordHasher<Member> hasher, ITokenService tokens)
    {
        _repo = repo;
        _hasher = hasher;
        _tokens = tokens;
    }

    public async Task<MemberResponse?> Register(MemberRequest memberRequest)
    {
        if (await GetMemberByEmail(memberRequest.Email) is not null)
        {
            return null;
        }

        Member member = MemberConverter.FromRequest(memberRequest);
        member.Password = _hasher.HashPassword(member, memberRequest.Password);

        _repo.Add(member);
        await _repo.SaveAsync();
        return MemberConverter.ToResponse(member);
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

    public async Task<TokenResponse?> Login(LoginRequest loginRequest)
    {
        Member? member = await _repo.FirstAsync(m => m.Email == loginRequest.Email);
        if (member is null) return null;
        if (loginRequest.Password is null) return null;
        var result = _hasher.VerifyHashedPassword(member, member.Password, loginRequest.Password);
        if (result == PasswordVerificationResult.Failed) return null;
        return new TokenResponse { Token = _tokens.CreateToken(member), Member = MemberConverter.ToResponse(member) }; 
    }

}
