using Backend.DTOs;
using Backend.Models;

namespace Backend.Services;

public interface IUserService
{
    public Task<UserRequest> AddUser(UserRequest user);
}
