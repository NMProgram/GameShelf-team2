namespace Backend.Services;

using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Models;
using Backend.Repos;

using Bogoware.Monads;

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

    public async Task<Result<TradeOfferResponse>> GetByID(Guid id)
    {
        Maybe<TradeOffer> offer = await _repo.FirstAsync(o => o.ID == id, t => t.Sender, t => t.OfferGame, t => t.ReceiveGame);
        return offer.Match(
            some => TradeConverter.ToOfferResponse(some), 
            () => Result.Failure<TradeOfferResponse>("No Trade with ID {id} was found.")
        );
    }
}
