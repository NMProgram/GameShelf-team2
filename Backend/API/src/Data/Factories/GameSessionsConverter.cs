namespace Backend.Contexts.Factories;

using DTOs;

using Models;

public static class GameSessionsConverter
{
    public static GameSession FromCreateRequest(CreateGameSessionRequest request, Member host) => new GameSession
    {
        Host = host,
        Title = request.Title,
        StartTime = request.StartTime,
        Place = request.Place,
        SeatCapacity = request.SeatCapacity
    };

    public static GameSessionResponse ToResponse(GameSession session, int signupCount) => new GameSessionResponse
    {
        ID = session.ID,
        Host = MemberConverter.ToResponse(session.Host),
        Title = session.Title,
        StartTime = session.StartTime,
        Place = session.Place,
        ConfirmedSeats = Math.Min(signupCount, session.SeatCapacity),
        WaitingSeats = Math.Max(0, signupCount - session.SeatCapacity),
        SeatCapacity = session.SeatCapacity,
        IsCancelled = session.IsCancelled,
    };

    public static GameSessionDetailResponse ToDetailResponse(GameSessionResponse response, ICollection<SessionSignup> signups) => new GameSessionDetailResponse
    {
        ID = response.ID,
        Host = response.Host,
        Title = response.Title,
        StartTime = response.StartTime,
        Place = response.Place,
        ConfirmedSeats = response.ConfirmedSeats,
        WaitingSeats = response.WaitingSeats,
        SeatCapacity = response.SeatCapacity,
        IsCancelled = response.IsCancelled,

        Confirmed = [.. signups
            .Take(response.SeatCapacity)
            .Select(SessionSignupConverter.ToResponse)],
        WaitingList = [.. signups
            .Skip(response.SeatCapacity)
            .Select(SessionSignupConverter.ToResponse)]
    };
}
