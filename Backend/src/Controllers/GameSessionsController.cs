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

}