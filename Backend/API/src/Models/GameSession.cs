namespace Backend.Models;

public class GameSession
{
    public Guid ID { get; init; } = Guid.NewGuid();
    public Guid HostID { get; set; }
    public string Title { get; init; } = string.Empty;
    public DateTimeOffset StartTime { get; init; }
    public string Place { get; init; } = string.Empty;
    public int SeatCapacity { get; init; } = 1;
    public bool IsCancelled { get; init; } = false;

    public Member Host { get; set; } = null!;
    public ICollection<SessionSignup> Signups { get; init; } = [];
}
