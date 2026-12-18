namespace Backend.Contexts.Factories;

using Models;

public static class RoleFactory
{
    public static Role Member => new Role { Name = "Member" };
    public static Role Admin => new Role { Name = "Admin" };
}
