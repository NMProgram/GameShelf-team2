namespace Backend.Services;

using Backend.Models;
using Backend.Repos;

using Bogoware.Monads;

using DTOs;

public class SessionSignupService : ISessionSignupService
{
    private readonly IRepository<SessionSignup> _signups;
    private readonly IRepository<GameSession> _sessions;
    private readonly IRepository<Game> _games;

    public SessionSignupService(IRepository<SessionSignup> signups, IRepository<GameSession> sessions, IRepository<Game> games)
    {
        _signups = signups;
        _sessions = sessions;
        _games = games;
    }

    public async Task<Result<SignupResult>> SignUp(Guid sessionID, SignupRequest request)
    {
        Maybe<GameSession> session = await _sessions.FirstAsync(s => s.ID == sessionID, s => s.Signups, s => s.Host);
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

        Game? game = request.BroughtGameID is null ? null : await _games.FirstAsync(g => g.ID == request.BroughtGameID);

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

    public async Task<Result<bool>> RemoveSignup(Guid sessionID, Guid memberID)
    {
        SessionSignup? foundSignup = await _signups.FirstAsync(s => s.SessionID == sessionID && s.MemberID == memberID);
        if (foundSignup is null) return Result.Failure<bool>("You're not signed up for this session.");

        _signups.Delete(foundSignup);
        await _signups.SaveAsync();
        return true;
    }
}
