namespace Backend.Services;

using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Models;
using Backend.Repos;

public class TradeOfferService : ITradeOfferService
{
    private readonly IRepository<TradeOffer> _repo;

    public TradeOfferService(IRepository<TradeOffer> repo)
    {
        _repo = repo;
    }

    public async Task<ICollection<TradeOfferResponse>> GetAll()
    {
        ICollection<TradeOffer> offers = await _repo.ManyAsync(_ => true, t => t.Sender, t => t.OfferGame, t => t.ReceiveGame);
        return [.. offers.Select(TradeConverter.ToOfferResponse)];
    }
}
