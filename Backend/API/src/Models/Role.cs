namespace Backend.Models;

public class Role
{
    public Guid ID { get; init; } = Guid.NewGuid();
    public required string Name { get; init; }
}
