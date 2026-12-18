namespace Backend.DTOs;

using System.ComponentModel;
using System.ComponentModel.DataAnnotations;

using Validation;

public record GameSessionResponse
{
    public Guid ID { get; init; }
    public required MemberResponse Host { get; init; }
    public required string Title { get; init; }
    public DateTimeOffset StartTime { get; init; }
    public required string Place { get; init; }
    public int ConfirmedSeats { get; init; }
    public int WaitingSeats { get; init; }
    public int SeatCapacity { get; init; }
    public bool IsCancelled { get; init; }
}

public record CreateGameSessionRequest : IValidatableObject
{
    public Guid HostID { get; init; }

    [Required]
    [MaxLength(50)]
    public string Title { get; init; } = "";
    public DateTimeOffset StartTime { get; init; }

    [Required]
    [MaxLength(50)]
    public string Place { get; init; } = "";

    [AtLeast(2)]
    [DisplayName("Seat Capacity")]
    public int SeatCapacity { get; init; }

    public IEnumerable<ValidationResult> Validate(ValidationContext _)
    {
        if (StartTime <= DateTimeOffset.UtcNow)
        {
            yield return new ValidationResult(
                "Sessions must start in the future",
                [nameof(StartTime)]
            );
        }
    }
}

public record UpdateGameSessionRequest : IValidatableObject
{
    [Required]
    [MaxLength(50)]
    public string Title { get; init; } = "";
    public DateTimeOffset StartTime { get; init; }

    [Required]
    [MaxLength(50)]
    public string Place { get; init; } = "";

    [AtLeast(2)]
    [DisplayName("Seat Capacity")]
    public int SeatCapacity { get; init; }

    public IEnumerable<ValidationResult> Validate(ValidationContext _)
    {
        if (StartTime <= DateTimeOffset.UtcNow)
        {
            yield return new ValidationResult(
                "Sessions must start in the future",
                [nameof(StartTime)]
            );
        }
    }
}

public record GameSessionDetailResponse : GameSessionResponse
{
    public SignupResponse[] Confirmed { get; init; } = [];
    public SignupResponse[] WaitingList { get; init; } = [];
}

public record SignupRequest
{
    public Guid MemberID { get; init; }
    public GameResponse? BroughtGame { get; init; }
}

public enum SignupResult
{
    Confirmed,
    WaitingList,
}

public record SignupResponse
{
    public required MemberResponse Member { get; init; }
    public DateTimeOffset SignedUpAt { get; init; }
    public GameResponse? BroughtGame { get; init; }
}
