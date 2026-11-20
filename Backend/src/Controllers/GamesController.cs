using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

using Backend.Models;
using DTOs;
using Services;

[ApiController]
[Route("api/[controller]")]
public class GamesController(IGameService service) : ControllerBase
{
    [HttpGet("{name}")]
    public async Task<ActionResult<GameResponse?>> FindByName(string name)
    {
        GameResponse? game = await service.FindByName(name);
        return game is not null ? Ok(game) : NotFound();
    }

    [HttpGet]
    public async Task<ActionResult<GameResponse[]>> FindAll()
    {
        ICollection<GameResponse> games = await service.GetAllGames();
        return games.Count == 0 ? NotFound() : Ok(games);
    }
}