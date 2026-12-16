namespace Backend.Models;

public class Member
{
    public Guid ID { get; set; } = Guid.NewGuid();
    public Guid RoleID { get; set; }
    public required string Name { get; set; }
    public required string Email { get; set; }
    public required string Password { get; set; }
    public string? Image { get; set; }

    public Role Role { get; set; } = null!;
}
