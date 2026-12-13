namespace Backend.Models;

public class Member
{
    public int ID { get; set; }
    public required string Name { get; set; }
    public required string Email { get; set; }
    public required string Password { get; set; }
    public string? Image { get; set; }

}

