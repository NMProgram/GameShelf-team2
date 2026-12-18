namespace Backend.Services;

using Backend.Contexts.Factories;
using Backend.DTOs;
using Backend.Models;
using Backend.Repos;

using Bogoware.Monads;

public class GameSessionService : IGameSessionService
{
    private readonly IRepository<GameSession> _sessions;
    private readonly IRepository<Member> _members;

    public GameSessionService(IRepository<GameSession> sessions, IRepository<Member> members)
    {
        _sessions = sessions;
        _members = members;
    }

    public async Task<Maybe<GameSessionResponse>> Create(CreateGameSessionRequest request)
    {
        async Task<Maybe<GameSessionResponse>> HandleFound(Member member)
        {
            GameSession session = GameSessionsConverter.FromCreateRequest(request, member);

            _sessions.Add(session);
            await _sessions.SaveAsync();
            return Maybe.Some(GameSessionsConverter.ToResponse(session, 0));
        }

        Maybe<Member> host = await _members.FirstAsync(m => m.ID == request.HostID);
        return await host.Bind(HandleFound);
    }

    public async Task<GameSessionResponse[]> GetUpcoming()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        ICollection<GameSession> sessions = await _sessions.ManyAsync(s => s.StartTime >= now, s => s.Signups, s => s.Host);

        return [.. sessions.OrderBy(s => s.StartTime).Select(s => GameSessionsConverter.ToResponse(s, s.Signups.Count))];
    }

    public async Task<Maybe<GameSessionDetailResponse>> GetByID(Guid id)
    {
        static async Task<Maybe<GameSessionDetailResponse>> HandleFound(GameSession session)
        {
            List<SessionSignup> signups = [.. session.Signups.OrderBy(signup => signup.CreationDate)];

            GameSessionResponse response = GameSessionsConverter.ToResponse(session, signups.Count);

            return Maybe.Some(GameSessionsConverter.ToDetailResponse(response, signups));
        }

        Maybe<GameSession> session = await _sessions.FirstAsync(s => s.ID == id, s => s.Signups, s => s.Host);
        return await session.Bind(HandleFound);
    }

    public async Task<Result<GameSessionResponse>> Update(Guid sessionID, UpdateGameSessionRequest request)
    {
        GameSession? foundSession = await _sessions.FirstAsync(s => s.ID == sessionID, s => s.Signups, s => s.Host);
        if (foundSession is null) return Result.Failure<GameSessionResponse>("Session not found.");

        foundSession.Title = request.Title;
        foundSession.Place = request.Place;
        foundSession.StartTime = request.StartTime;
        foundSession.SeatCapacity = request.SeatCapacity;

        _sessions.Update(foundSession);
        await _sessions.SaveAsync();
        return GameSessionsConverter.ToResponse(foundSession, foundSession.Signups.Count);
    }

    public async Task<bool> Delete(Guid sessionID)
    {
        GameSession? foundSession = await _sessions.FirstAsync(s => s.ID == sessionID);
        if (foundSession is null) return false;

        _sessions.Delete(foundSession);
        await _sessions.SaveAsync();
        return true;
    }
}
