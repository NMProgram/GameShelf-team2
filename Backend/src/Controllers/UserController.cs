using Backend.DTOs;
using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("/api/users")]
public class UserController(IUserService service) : Controller
{

    [HttpPost]
    public async Task<ActionResult<UserRequest>> AddUser(UserRequest user)
    {
        await service.AddUser(user);
        return Created();
    }
}