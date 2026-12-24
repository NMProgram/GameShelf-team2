namespace Backend.Controllers;

using Bogoware.Monads;

using DTOs;

using Microsoft.AspNetCore.Mvc;

using Services;

[ApiController]
[Route("api/[controller]")]
public class TradeOffersController : ControllerBase
{
    private readonly ITradeOfferService _service;

    public TradeOffersController(ITradeOfferService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        ICollection<TradeOfferResponse> response = await _service.GetAll();
        return response.Count == 0 ? NoContent() : Ok(response);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetByID(Guid id)
    {
        Result<TradeOfferResponse> response = await _service.GetByID(id);
        return response.Match<IActionResult>(Ok, NotFound);
    }
}
