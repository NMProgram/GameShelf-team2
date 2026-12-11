using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

using Backend.Models;

using Bogoware.Monads;

using DTOs;

using Services;

[ApiController]
[Route("api/[controller]")]
public class GameSessionsController(IGameSessionService service) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetUpComing()
    {
        ICollection<GameSessionResponse> sessions = await service.GetUpcoming();
        return Ok(sessions);
    }


    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetByID(Guid id)
    {
        Maybe<GameSessionDetailResponse> session = await service.GetByID(id);
        return session.Match<IActionResult>(Ok, NotFound);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateGameSessionRequest request)
    {
        GameSessionResponse created = await service.Create(request);
        return CreatedAtAction(nameof(GetByID), new { id = created.ID }, created);
    }

    [HttpPost("{sessionID:guid}/signups")]
    public async Task<IActionResult> Signup(Guid sessionID, SignupRequest request)
    {
        Result<SignupResult> result = await service.SignUp(sessionID, request);
        return result.Match<IActionResult>(
            succ => Ok(new { status = succ.ToString() }), 
            BadRequest
        );
    }

}
