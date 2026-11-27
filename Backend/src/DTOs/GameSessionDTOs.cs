namespace Backend.DTOs;

public record GameSessionResponse
{
    public Guid ID { get; init; }
    public Guid HostID { get; init; }
    public string Title { get; init; } = "";
    public DateTime StartTime { get; init; }
    public string Place { get; init; } = "";
    public int SeatCapacity { get; init; }
    public bool isCancelled { get; init; }
}

public record SignupRequest
{
    public Guid MemberID { get; init; }
    public Guid? BroughtGameID { get; init; }
}

public enum SignupResult
{
    Confirmed,
    WaitingList,
    SessionNotFound,
    SessionClosed,
    AlreadySignedUp
}