namespace Backend.Services;
using DTOs;
using Models;
using Repos;

public class UserService(IRepository<User> repo) : IUserService
{
    public async Task<UserRequest> AddUser(UserRequest user)
    {
        repo.Add(new User() { Name = user.Name });
        await repo.SaveAsync();
        return user;
    }
}