namespace Backend.Controllers;

using Backend.DTOs;
using Backend.Services;

using Bogoware.Monads;

using Microsoft.AspNetCore.Mvc;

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

    [HttpDelete("{sessionID:guid}/signups/{memberID:guid}")]
    public async Task<IActionResult> RemoveSignup(Guid sessionID, Guid memberID)
    {
        bool result = await service.RemoveSignup(sessionID, memberID);
        return result ? NoContent() : NotFound(new { message = "You're not signed up for this session." });
    }

    [HttpDelete("{sessionID:guid}")]
    public async Task<IActionResult> Delete(Guid sessionID)
    {
        bool result = await service.Delete(sessionID);
        return result ? NoContent() : NotFound(new { message = "Something went wrong with deleting this session" });
    }

    [HttpPut("{sessionID:guid}")]
    public async Task<IActionResult> Update(Guid sessionID, UpdateGameSessionRequest request)
    {
        Maybe<GameSessionResponse> updatedSession = await service.Update(sessionID, request);
        return updatedSession.Match<IActionResult>(Ok, NotFound);
    }

}
