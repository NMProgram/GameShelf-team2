namespace Backend.Services;

using Backend.DTOs;

using Bogoware.Monads;

public interface ITradeOfferService
{
    Task<ICollection<TradeOfferResponse>> GetAll();
    Task<Result<TradeOfferResponse>> GetByID(Guid id);
}
