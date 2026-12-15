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
    public async Task<IActionResult> AddMember(MemberRequest memberRequest)
    {
        var member = await service.Register(memberRequest);
        if (member == null) return BadRequest();
        return CreatedAtAction(nameof(GetMemberByEmail), new { email = member.Email }, member);
    }

    [HttpGet("{email}")]
    public async Task<ActionResult<MemberResponse>> GetMemberByEmail(string email)
    {
        var member = await service.GetMemberByEmail(email);
        if (member is null) return NotFound();
        return Ok(member);
    }

    [HttpGet]
    public async Task<ActionResult<ICollection<MemberResponse>>> GetAllMembers()
    {
        var members = await service.GetAllMembers();
        return Ok(members);
    }


    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest loginRequest)
    {
        TokenResponse? result = await service.Login(loginRequest);

        if (result is null) return Unauthorized();
        return Ok(result);
    }
}
