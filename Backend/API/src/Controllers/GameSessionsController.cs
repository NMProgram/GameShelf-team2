namespace Backend.Controllers;

using Backend.DTOs;
using Backend.Services;

using Bogoware.Monads;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class GameSessionsController : ControllerBase
{
    private readonly IGameSessionService _sessions;
    private readonly ISessionSignupService _signups;

    public GameSessionsController(IGameSessionService sessions, ISessionSignupService signups)
    {
        _sessions = sessions;
        _signups = signups;
    }

    [HttpGet]
    public async Task<IActionResult> GetUpComing()
    {
        ICollection<GameSessionResponse> sessions = await _sessions.GetUpcoming();
        return Ok(sessions);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetByID(Guid id)
    {
        Maybe<GameSessionDetailResponse> session = await _sessions.GetByID(id);
        return session.Match<IActionResult>(Ok, NotFound);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateGameSessionRequest request)
    {
        Maybe<GameSessionResponse> created = await _sessions.Create(request);
        return created.Match<IActionResult>(
            some => CreatedAtAction(nameof(GetByID), new { id = some.ID }, some),
            none: Unauthorized
        );
    }

    [HttpPost("{sessionID:guid}/signups")]
    public async Task<IActionResult> Signup(Guid sessionID, SignupRequest request)
    {
        Result<SignupResult> result = await _signups.SignUp(sessionID, request);
        return result.Match<IActionResult>(
            succ => Ok(new { status = succ.ToString() }),
            BadRequest
        );
    }

    [HttpDelete("{sessionID:guid}/signups/{memberID:guid}")]
    public async Task<IActionResult> RemoveSignup(Guid sessionID, Guid memberID)
    {
        Result<bool> result = await _signups.RemoveSignup(sessionID, memberID);
        return result.Match<IActionResult>(
            succ => NoContent(),
            error => NotFound(error)
        );
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{sessionID:guid}")]
    public async Task<IActionResult> Update(Guid sessionID, UpdateGameSessionRequest request)
    {
        Result<GameSessionResponse> updatedSession = await _sessions.Update(sessionID, request);
        return updatedSession.Match<IActionResult>(
            Ok,
            error => NotFound(error)
        );
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{sessionID:guid}")]
    public async Task<IActionResult> Delete(Guid sessionID)
    {
        bool result = await _sessions.Delete(sessionID);
        return result ? NoContent() : NotFound(new { message = "Something went wrong with deleting this session" });
    }

}
