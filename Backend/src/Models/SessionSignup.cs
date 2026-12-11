namespace Backend.Models;

public class SessionSignup
{
    public required Guid SessionID { get; set; }
    public required Guid MemberID { get; set; }
    public Game? BroughtGame { get; set; }
    public DateTime CreationDate { get; set; } = DateTime.Now;
}
