namespace Backend.Controllers;

using DTOs;

using Microsoft.AspNetCore.Mvc;

using Services;

[ApiController]
[Route("api/[controller]")]
public class GamesController(IGameService service) : ControllerBase
{
    [HttpGet("{name}")]
    public async Task<ActionResult<GameResponse>> FindByName(string name)
    {
        GameResponse game = await service.FindByName(name);
        return Ok(game);
    }

    [HttpGet]
    public async Task<ActionResult<GameResponse[]>> FindAll()
    {
        ICollection<GameResponse> games = await service.GetAllGames();
        return games.Count == 0 ? NotFound() : Ok(games);
    }

    [HttpPost]
    public async Task<ActionResult<GameResponse>> AddGame(GameRequest req)
    {
        GameResponse created = await service.AddGame(req);
        return CreatedAtAction(nameof(FindByName), created, created.Name);
    }
}
