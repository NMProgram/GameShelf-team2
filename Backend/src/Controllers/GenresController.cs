namespace Backend.Controllers;

using DTOs;

using Microsoft.AspNetCore.Mvc;

using Services;

[ApiController]
[Route("api/[controller]")]
public class GenresController : ControllerBase
{
    private readonly IGenreService _service;

    public GenresController(IGenreService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<ICollection<GenreResponse>>> GetAllGenres()
    {
        ICollection<GenreResponse> response = await _service.GetAllGenres();
        return response.Count == 0 ? NotFound() : Ok(response);
    }
}
