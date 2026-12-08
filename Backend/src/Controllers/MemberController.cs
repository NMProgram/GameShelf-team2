namespace Backend.Controllers;

using Backend.Models;

using DTOs;

using Microsoft.AspNetCore.Mvc;

using Services;

[ApiController]
[Route("/api/members")]

public class MemberController(IMemberService service) : Controller
{
    [HttpPost]
    public async Task<ActionResult<MemberResponse>> AddMember(MemberRequest memberRequest)
    {
        var member = await service.AddMember(memberRequest);
        return CreatedAtAction(nameof(GetMemberByEmail), new{email = member.Email}, member); // should be changed when GET method is defined
    }

    [HttpGet("{email}")]
    public async Task<ActionResult<MemberResponse>> GetMemberByEmail(string email)
    {
        var member = await service.GetMemberByEmail(email);
        if(member is null) return NotFound();
        return Ok(member);
    }

    [HttpGet]
    public async Task<ActionResult<ICollection<MemberResponse>>> GetAllMembers()
    {
        var members = await service.GetAllMembers();
        if(members is null || members.Count == 0) return NoContent();
        return Ok(members);
    }


    [HttpPost("login")]
    public async Task<ActionResult<MemberResponse>> Login(LoginRequest loginRequest)
    {
        MemberResponse? member = await service.Login(loginRequest);

        if(member is null) return Unauthorized();
        return Ok(member);
    } 
}
