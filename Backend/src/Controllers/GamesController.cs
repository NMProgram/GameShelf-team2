namespace Backend.Controllers;

using Bogoware.Monads;

using DTOs;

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
        return result.Match<IActionResult>(successful: Ok, failure: err => NotFound(err.Message));
    }

    [HttpGet]
    public async Task<IActionResult> FindAll()
    {
        ICollection<GameResponse> games = await service.GetAllGames();
        return games.Count == 0 ? NoContent() : Ok(games);
    }

    [HttpPost]
    public async Task<IActionResult> AddGame(GameRequest req)
    {
        Result<GameResponse> created = await service.AddGame(req);
        return created.Match<IActionResult>(
            succ => CreatedAtAction(nameof(FindByName), succ, succ.Name),
            failure: err => BadRequest(err.Message)
        );
    }

    [HttpDelete("{name}")]
    public async Task<IActionResult> DeleteByName(string name)
    {
        bool exists = await service.DeleteByName(name);
        return exists ? NoContent() : NotFound($"Game `{name}` does not exist.");
    }

}
