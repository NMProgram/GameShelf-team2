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
    private readonly IRepository<Member> _members;
    public GameSessionService(IRepository<GameSession> repo, IRepository<SessionSignup> signups, IRepository<Game> games, IRepository<Member> members)
    {
        _repo = repo;
        _signups = signups;
        _games = games;
        _members = members;
    }

    public async Task<Maybe<GameSessionResponse>> Create(CreateGameSessionRequest request)
    {
        Maybe<Member> host = await _members.FirstAsync(m => m.ID == request.HostID);
        return await host.Bind(
            async member =>
            {
                GameSession session = GameSessionsConverter.FromCreateRequest(request, member);

                _repo.Add(session);
                await _repo.SaveAsync();
                return Maybe.Some(GameSessionsConverter.ToResponse(session, 0));
            }
        );
    }

    public async Task<GameSessionResponse[]> GetUpcoming()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        ICollection<GameSession> sessions = await _repo.ManyAsync(s => s.StartTime >= now, s => s.Signups, s => s.Host);

        return [.. sessions.OrderBy(s => s.StartTime).Select(s => GameSessionsConverter.ToResponse(s, s.Signups.Count))];
    }

    public async Task<Maybe<GameSessionDetailResponse>> GetByID(Guid id)
    {
        GameSession? session = await _repo.FirstAsync(s => s.ID == id, s => s.Signups, s => s.Host);
        if (session is null) return null;

        List<SessionSignup> signups = [.. session.Signups.OrderBy(signup => signup.CreationDate)];

        GameSessionResponse response = GameSessionsConverter.ToResponse(session, signups.Count);

        return GameSessionsConverter.ToDetailResponse(response, signups);
    }

    public async Task<Result<SignupResult>> SignUp(Guid sessionID, SignupRequest request)
    {
        Maybe<GameSession> session = await _repo.FirstAsync(s => s.ID == sessionID, s => s.Signups, s => s.Host);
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
}
