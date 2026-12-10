using Backend.DTOs;
using Backend.Models;
using Backend.Exceptions;
using Backend.Repos;
using Microsoft.EntityFrameworkCore.ChangeTracking.Internal;

namespace Backend.Services;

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
        DateTime now = DateTime.Now;
        ICollection<GameSession> sessions = await _repo.ManyAsync(s => s.StartTime >= now);

        List<Guid> sessionIDs = sessions.Select(s => s.ID).ToList();
        ICollection<SessionSignup> signups = await _signups.ManyAsync(signup => sessionIDs.Contains(signup.SessionID));

        return sessions.OrderBy(s => s.StartTime).Select(s => ToResponse(s, signups.Count(signup => signup.SessionID == s.ID))).ToArray();
    }

    public async Task<GameSessionDetailResponse?> GetByID(Guid id)
    {
        GameSession? session = await _repo.FirstAsync(s => s.ID == id);
        if (session is null) return null;

        List<SessionSignup> signups = (await _signups.ManyAsync(signup => signup.SessionID == id))
        .OrderBy(signup => signup.CreationDate)
        .ToList();

        List<Guid> broughtGameIDs = signups.Where(signup => signup.BroughtGameID != null).Select(signup => signup.BroughtGameID.Value).ToList();
        ICollection<Game> games = await _games.ManyAsync(g => broughtGameIDs.Contains(g.ID));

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

            // The first people who signed up have a confirmed seat, the rest are in the waitinglist
            Confirmed = signups
                .Take(session.SeatCapacity)
                .Select(signup => ToSignup(signup, games.FirstOrDefault(g => g.ID == signup.BroughtGameID)))
                .ToArray(),
            WaitingList = signups
                .Skip(session.SeatCapacity)
                .Select(signup => ToSignup(signup, games.FirstOrDefault(g => g.ID == signup.BroughtGameID)))
                .ToArray()
        };
    }

    public async Task<SignupResult> SignUp(Guid sessionID, SignupRequest request)
    {
        GameSession? session = await _repo.FirstAsync(s => s.ID == sessionID);
        NotFoundException.ThrowIfNull(session);

        if (session.IsCancelled || session.StartTime <= DateTime.Now)
        {
            throw new BadRequestException("You can no longer signup for this session");
        }
        
        ICollection<SessionSignup> existing = await _signups.ManyAsync(signup => signup.SessionID == sessionID);
        if (existing.Any(signup => signup.MemberID == request.MemberID))
        {
            throw new BadRequestException("You're already signed up!");
        }
        
        if (request.BroughtGameID is not null)
        {
            Game? game = await _games.FirstAsync(g => g.ID == request.BroughtGameID);
            if (game is null)
            {
                throw new BadRequestException("That game does not exist.");
            }
        }

        _signups.Add(new SessionSignup
        {
          SessionID = sessionID,
          MemberID = request.MemberID,
          BroughtGameID = request.BroughtGameID,
        });
        await _signups.SaveAsync();

        return existing.Count < session.SeatCapacity ? SignupResult.Confirmed : SignupResult.WaitingList;
    }


    private static GameSessionResponse ToResponse(GameSession session, int signupCount) => new GameSessionResponse
    {
        ID              = session.ID,
        HostID          = session.HostID,
        Title           = session.Title,
        StartTime       = session.StartTime,
        Place           = session.Place,
        ConfirmedSeats  = Math.Min(signupCount, session.SeatCapacity),
        WaitingSeats    = Math.Max(0, signupCount - session.SeatCapacity),
        SeatCapacity    = session.SeatCapacity,
        IsCancelled     = session.IsCancelled,
    };

    private static SignupResponse ToSignup(SessionSignup signup, Game? game) => new SignupResponse
    {
        MemberID = signup.MemberID,
        SignedUpAt = signup.CreationDate,
        BroughtGame = game?.Name
    };
}