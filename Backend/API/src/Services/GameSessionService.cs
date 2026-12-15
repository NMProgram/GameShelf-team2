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
        Maybe<Member> host = await _members.FirstAsync(m => m.ID == request.HostID);
        return await host.Bind(
            async member =>
            {
                GameSession session = GameSessionsConverter.FromCreateRequest(request, member);

                _sessions.Add(session);
                await _sessions.SaveAsync();
                return Maybe.Some(GameSessionsConverter.ToResponse(session, 0));
            }
        );
    }

    public async Task<GameSessionResponse[]> GetUpcoming()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        ICollection<GameSession> sessions = await _sessions.ManyAsync(s => s.StartTime >= now, s => s.Signups, s => s.Host);

        return [.. sessions.OrderBy(s => s.StartTime).Select(s => GameSessionsConverter.ToResponse(s, s.Signups.Count))];
    }

    public async Task<Maybe<GameSessionDetailResponse>> GetByID(Guid id)
    {
        GameSession? session = await _sessions.FirstAsync(s => s.ID == id, s => s.Signups, s => s.Host);
        if (session is null) return null;

        List<SessionSignup> signups = [.. session.Signups.OrderBy(signup => signup.CreationDate)];

        GameSessionResponse response = GameSessionsConverter.ToResponse(session, signups.Count);

        return GameSessionsConverter.ToDetailResponse(response, signups);
    }
}
