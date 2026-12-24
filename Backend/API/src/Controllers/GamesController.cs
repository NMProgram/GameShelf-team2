namespace Backend.Controllers;

using Bogoware.Monads;

using DTOs;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

using Services;

[ApiController]
[Route("api/[controller]")]
public class GamesController(IGameService service) : ControllerBase
{
    [HttpGet("{name}")]
    public async Task<IActionResult> FindByName(string name)
    {
        Result<GameResponse> result = await service.FindByName(name);
        return result.Match<IActionResult>(successful: Ok, failure: NotFound);
    }

    [HttpGet]
    public async Task<IActionResult> FindAll()
    {
        ICollection<GameResponse> games = await service.GetAllGames();
        return Ok(games);
    }

    [HttpPost]
    public async Task<IActionResult> AddGame(GameRequest req)
    {
        Result<GameResponse> created = await service.AddGame(req);
        return created.Match<IActionResult>(
            succ => CreatedAtAction(nameof(FindByName), succ, succ.Name),
            failure: BadRequest
        );
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{name}")]
    public async Task<IActionResult> DeleteByName(string name)
    {
        bool exists = await service.DeleteByName(name);
        return exists ? NoContent() : NotFound(Result.From($"Game `{name}` does not exist."));
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{name}")]
    public async Task<IActionResult> Update(string name, GameRequest req)
    {
        Result<GameResponse> found = await service.FindByName(name);
        if (found.IsFailure)
        {
            return await AddGame(req);
        }

        Result<GameResponse> updated = await service.UpdateGame(req);
        return updated.Match<IActionResult>(Ok, BadRequest);
    }

}
