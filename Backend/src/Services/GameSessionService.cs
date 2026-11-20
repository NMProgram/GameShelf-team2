using Backend.DTOs;
using Backend.Models;
using Backend.Repos;

namespace Backend.Services;

public class GameSessionService : IGameSessionService
{
    private readonly IRepository<GameSession> _repo;
    public GameSessionService(IRepository<GameSession> repo) => _repo = repo;

    public async Task<GameSessionResponse[]> GetUpcoming()
    {
        DateTime now = DateTime.Now;
        ICollection<GameSession> sessions = await _repo.ManyAsync(s => s.StartTime >= now);
        return sessions.OrderBy(s => s.StartTime).Select(ToResponse).ToArray();
    }

    public async Task<GameSessionResponse?> GetByID(Guid id)
    {
        GameSession? session = await _repo.FirstAsync(s => s.ID == id);
        return session is null ? null : ToResponse(session);
    }

    private static GameSessionResponse ToResponse(GameSession session) => new GameSessionResponse
    {
        ID              = session.ID,
        HostID          = session.HostID,
        Title           = session.Title,
        StartTime       = session.StartTime,
        Place           = session.Place,
        SeatCapacity    = session.SeatCapacity,
        isCancelled     = session.isCancelled,
    };
}