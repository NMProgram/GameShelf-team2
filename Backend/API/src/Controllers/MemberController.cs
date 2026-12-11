namespace Backend.Controllers;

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
        await service.AddMember(memberRequest);
        return Created(); // should be changed when GET method is defined
    }
}
