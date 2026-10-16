using Backend.DTOs;
using Backend.Models;
using Backend.Repos;

namespace Backend.Services;

public class UserService(IRepository<User> repo) : IUserService
{
    public async Task<UserRequest> AddUser(UserRequest user)
    {
        repo.Add(new User() { Name = user.Name });
        await repo.SaveAsync();
        return user;
    }
}