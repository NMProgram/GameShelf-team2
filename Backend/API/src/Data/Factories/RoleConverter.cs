namespace Backend.Contexts.Factories;

using Backend.DTOs;

using Models;

public static class RoleConverter
{
    public static RoleResponse ToResponse(Role role) => new RoleResponse
    {
        Name = role.Name
    };
}
