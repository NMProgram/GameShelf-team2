namespace Backend.Services;

using Backend.DTOs;

public interface ITradeOfferService
{
    Task<ICollection<TradeOfferResponse>> GetAll();
}
