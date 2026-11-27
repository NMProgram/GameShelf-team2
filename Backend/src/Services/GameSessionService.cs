using Backend.DTOs;
using Backend.Models;
using Backend.Repos;

namespace Backend.Services;

public class GameSessionService : IGameSessionService
{
    private readonly IRepository<GameSession> _repo;
    private readonly IRepository<SessionSignup> _signups;
    public GameSessionService(IRepository<GameSession> repo, IRepository<SessionSignup> signups)
    {
        _repo = repo;
        _signups = signups;
    }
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

    public async Task<SignupResult> SignUp(Guid sessionID, SignupRequest request)
    {
        GameSession? session = await _repo.FirstAsync(s => s.ID == sessionID);
        if (session is null) return SignupResult.SessionNotFound;
        if (session.isCancelled || session.StartTime <= DateTime.Now) return SignupResult.SessionClosed;
        
        ICollection<SessionSignup> existing = await _signups.ManyAsync(signup => signup.SessionID == sessionID);
        if (existing.Any(signup => signup.MemberID == request.MemberID)) return SignupResult.AlreadySignedUp;
        
        _signups.Add(new SessionSignup
        {
          SessionID = sessionID,
          MemberID = request.MemberID,
          BroughtGameID = request.BroughtGameID,  
        });
        await _signups.SaveAsync();

        return existing.Count < session.SeatCapacity ? SignupResult.Confirmed : SignupResult.WaitingList;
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