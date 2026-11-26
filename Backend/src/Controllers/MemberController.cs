namespace Backend.Controllers;

using DTOs;
using Microsoft.AspNetCore.Mvc;
using Services;

[ApiController]
[Route("/api/members")]

public class MemberController(IMemberService service) : Controller
{
    [HttpPost]

    public async Task<ActionResult<MemberRequest>> AddMember(MemberRequest memberRequest)
    {
        if(memberRequest.Password.Length > 20 || memberRequest.Password.Length < 8)
        {
            return BadRequest();
        }
        bool containsDigits = memberRequest.Password.Any(char.IsDigit);
        bool containsLetters = memberRequest.Password.Any(char.IsLetter);

        if(!containsDigits || !containsLetters) return BadRequest();

        string[] arraySpecialChar = {"@", "!", "?", ".", "&", "#"};

        // idk of dit werkt 
        bool containsSpecialChar = arraySpecialChar.Any(c => memberRequest.Password.Contains(c));

        await service.AddMember(memberRequest);
        return Created();
    }
}