namespace Backend.Services;

using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Models;
using Backend.Repos;

using Bogoware.Monads;

public class GameSessionService : IGameSessionService
{
    private readonly IRepository<GameSession> _repo;
    private readonly IRepository<SessionSignup> _signups;
    private readonly IRepository<Game> _games;
    public GameSessionService(IRepository<GameSession> repo, IRepository<SessionSignup> signups, IRepository<Game> games)
    {
        _repo = repo;
        _signups = signups;
        _games = games;
    }

    public async Task<GameSessionResponse> Create(CreateGameSessionRequest request)
    {
        GameSession session = new GameSession
        {
            HostID = request.HostID,
            Title = request.Title,
            StartTime = request.StartTime,
            Place = request.Place,
            SeatCapacity = request.SeatCapacity
        };

        _repo.Add(session);
        await _repo.SaveAsync();
        return ToResponse(session, 0);
    }

    public async Task<GameSessionResponse[]> GetUpcoming()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        ICollection<GameSession> sessions = await _repo.ManyAsync(s => s.StartTime >= now, s => s.Signups);

        return [.. sessions.OrderBy(s => s.StartTime).Select(s => ToResponse(s, s.Signups.Count))];
    }

    public async Task<Maybe<GameSessionDetailResponse>> GetByID(Guid id)
    {
        GameSession? session = await _repo.FirstAsync(s => s.ID == id, s => s.Signups);
        if (session is null) return null;

        List<SessionSignup> signups = [.. session.Signups.OrderBy(signup => signup.CreationDate)];

        GameSessionResponse response = ToResponse(session, signups.Count);

        return new GameSessionDetailResponse
        {
            ID = response.ID,
            HostID = response.HostID,
            Title = response.Title,
            StartTime = response.StartTime,
            Place = response.Place,
            ConfirmedSeats = response.ConfirmedSeats,
            WaitingSeats = response.WaitingSeats,
            SeatCapacity = response.SeatCapacity,
            IsCancelled = response.IsCancelled,

            Confirmed = [.. signups
                .Take(session.SeatCapacity)
                .Select(ToSignup)],
            WaitingList = [.. signups
                .Skip(session.SeatCapacity)
                .Select(ToSignup)]
        };
    }

    public async Task<Result<SignupResult>> SignUp(Guid sessionID, SignupRequest request)
    {
        Maybe<GameSession> session = await _repo.FirstAsync(s => s.ID == sessionID, s => s.Signups);
        return await session.Match(
            HandleSignUp(sessionID, request),
            () => Result.Failure<SignupResult>("You can no longer signup for this session")
        );
    }

    private Func<GameSession, Task<Result<SignupResult>>> HandleSignUp(Guid sessionID, SignupRequest request) => async session =>
    {
        if (session.IsCancelled || session.StartTime <= DateTimeOffset.UtcNow)
        {
            return Result.Failure<SignupResult>("You can no longer signup for this session");
        }

        if (session.Signups.Any(signup => signup.MemberID == request.MemberID))
        {
            return Result.Failure<SignupResult>("You're already signed up!");
        }

        Game? game = request.BroughtGame is null ? null : await _games.FirstAsync(g => g.ID == request.BroughtGame.ID);

        int signupCount = session.Signups.Count;

        _signups.Add(new SessionSignup
        {
            SessionID = sessionID,
            MemberID = request.MemberID,
            BroughtGame = game,
        });
        await _signups.SaveAsync();

        return signupCount < session.SeatCapacity ? SignupResult.Confirmed : SignupResult.WaitingList;
    };

    public async Task<bool> RemoveSignup(Guid sessionID, Guid memberID)
    {
        SessionSignup? foundSignup = await _signups.FirstAsync(s => s.SessionID == sessionID && s.MemberID == memberID);
        if (foundSignup is null) return false;

        _signups.Delete(foundSignup);
        await _signups.SaveAsync();
        return true;
    }

    public async Task<bool> Delete(Guid sessionID)
    {
        GameSession? foundSession = await _repo.FirstAsync(s => s.ID == sessionID);
        if (foundSession is null) return false;

        _repo.Delete(foundSession);
        await _repo.SaveAsync();
        return true;
    }

    public async Task<Maybe<GameSessionResponse>> Update(Guid sessionID, UpdateGameSessionRequest request) 
    {   
        GameSession? foundSession = await _repo.FirstAsync(s => s.ID == sessionID, s => s.Signups);
        if (foundSession is null) return null;

        foundSession.Title = request.Title;
        foundSession.Place = request.Place;
        foundSession.StartTime = request.StartTime;
        foundSession.SeatCapacity = request.SeatCapacity;

        _repo.Update(foundSession);
        await _repo.SaveAsync();
        return ToResponse(foundSession, foundSession.Signups.Count);
    }
    
    private static GameSessionResponse ToResponse(GameSession session, int signupCount) => new GameSessionResponse
    {
        ID = session.ID,
        HostID = session.HostID,
        Title = session.Title,
        StartTime = session.StartTime,
        Place = session.Place,
        ConfirmedSeats = Math.Min(signupCount, session.SeatCapacity),
        WaitingSeats = Math.Max(0, signupCount - session.SeatCapacity),
        SeatCapacity = session.SeatCapacity,
        IsCancelled = session.IsCancelled,
    };

    private static SignupResponse ToSignup(SessionSignup signup) => new SignupResponse
    {
        MemberID = signup.MemberID,
        SignedUpAt = signup.CreationDate,
        BroughtGame = signup.BroughtGame is null ? null : GameConverter.ToResponse(signup.BroughtGame)
    };
}
