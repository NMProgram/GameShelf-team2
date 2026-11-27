using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

using Backend.Models;
using DTOs;
using Services;

[ApiController]
[Route("api/[controller]")]
public class GameSessionsController(IGameSessionService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<GameSessionResponse[]>> GetUpComing()
    {
        ICollection<GameSessionResponse> sessions = await service.GetUpcoming();
        return Ok(sessions);
    }


    [HttpGet("{id:guid}")]
    public async Task<ActionResult<GameSessionResponse?>> GetByID(Guid id)
    {
        GameSessionResponse? session = await service.GetByID(id);
        return session is not null ? Ok(session) : NotFound();
    }

    public async Task<IActionResult> Signup(Guid id, SignupRequest request)
    {
        SignupResult result = await service.SignUp(id, request);

        return result switch
        {
            SignupResult.SessionNotFound => NotFound(),
            SignupResult.SessionClosed => BadRequest("You can no longer signup for this session"),
            SignupResult.AlreadySignedUp => Conflict("You're already signed up for this session"),
            _ => Ok(new {status = result.ToString()})
        };
    }

}