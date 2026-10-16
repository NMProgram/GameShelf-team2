namespace Backend.Services;
using DTOs;

public interface IUserService
{
    public Task<UserRequest> AddUser(UserRequest user);
}
