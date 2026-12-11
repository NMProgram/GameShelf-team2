using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Exceptions;
using Backend.Models;
using Backend.Repos;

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
        ICollection<GameSession> sessions = await _repo.ManyAsync(s => s.StartTime >= now, s => s.Signups);

        return sessions.OrderBy(s => s.StartTime).Select(s => ToResponse(s, s.Signups.Count)).ToArray();
    }

    public async Task<GameSessionDetailResponse?> GetByID(Guid id)
    {
        GameSession? session = await _repo.FirstAsync(s => s.ID == id, s => s.Signups);
        if (session is null) return null;

        List<SessionSignup> signups = session.Signups.OrderBy(signup => signup.CreationDate).ToList();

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

            Confirmed = signups
                .Take(session.SeatCapacity)
                .Select(ToSignup)
                .ToArray(),
            WaitingList = signups
                .Skip(session.SeatCapacity)
                .Select(ToSignup)
                .ToArray()
        };
    }

    public async Task<SignupResult> SignUp(Guid sessionID, SignupRequest request)
    {
        GameSession? session = await _repo.FirstAsync(s => s.ID == sessionID, s => s.Signups);
        NotFoundException.ThrowIfNull(session);

        if (session.IsCancelled || session.StartTime <= DateTime.Now)
        {
            throw new BadRequestException("You can no longer signup for this session");
        }

        if (session.Signups.Any(signup => signup.MemberID == request.MemberID))
        {
            throw new BadRequestException("You're already signed up!");
        }

        Game? game = null;
        if (request.BroughtGame is not null)
        {
            game = await _games.FirstAsync(g => g.ID == request.BroughtGame.ID) ?? throw new BadRequestException("That game does not exist anymore");
        }

        int signupCount = session.Signups.Count;

        _signups.Add(new SessionSignup
        {
            SessionID = sessionID,
            MemberID = request.MemberID,
            BroughtGame = game,
        });
        await _signups.SaveAsync();

        return signupCount < session.SeatCapacity ? SignupResult.Confirmed : SignupResult.WaitingList;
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
