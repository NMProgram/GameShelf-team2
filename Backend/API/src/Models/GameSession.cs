namespace Backend.Models;

public class GameSession
{
    public Guid ID { get; init; } = Guid.NewGuid();
    public Guid HostID { get; set; }
    public string Title { get; set; } = string.Empty;
    public DateTimeOffset StartTime { get; set; }
    public string Place { get; set; } = string.Empty;
    public int SeatCapacity { get; set; } = 1;
    public bool IsCancelled { get; set; } = false;

    public Member Host { get; set; } = null!;
    public ICollection<SessionSignup> Signups { get; init; } = [];
}
