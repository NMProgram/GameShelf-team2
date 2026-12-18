namespace Backend.Contexts.Factories;

using Models;

public static class RoleFactory
{
    public static readonly Role Member = new Role { Name = "Member" };
    public static readonly Role Admin = new Role { Name = "Admin" };
}
