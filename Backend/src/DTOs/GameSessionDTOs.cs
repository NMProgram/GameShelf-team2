namespace Backend.DTOs;

public record GameSessionResponse
{
    public Guid ID { get; init; }
    public Guid HostID { get; init; }
    public string Title { get; init; } = "";
    public DateTime StartTime { get; init; }
    public string Place { get; init; } = "";
    public int ConfirmedSeats { get; init; }
    public int WaitingSeats { get; init; }
    public int SeatCapacity { get; init; }
    public bool isCancelled { get; init; }
}

public record CreateGameSessionRequest
{
    public Guid HostID { get; init; }

    public required string Title { get; init; }
    public DateTime StartTime { get; init; }
    public required string Place { get; init; }
    public int SeatCapacity { get; init; }
}

public record GameSessionDetailResponse : GameSessionResponse
{
    public SignupResponse[] Confirmed { get; init; } = [];
    public SignupResponse[] WaitingList { get; init; } = [];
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
}

public record SignupResponse
{
    public Guid MemberID { get; init; }
    public DateTime SignedUpAt { get; init; }
    public string? BroughtGame { get; init; }
}
