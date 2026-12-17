namespace Backend.Contexts.Factories;

using Models;

public static class RoleFactory
{
    public static Role Member => new Role { Name = "Member" };
}
