namespace Backend.Controllers;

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
}
