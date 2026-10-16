namespace Backend.Controllers;
using DTOs;
using Services;
using Microsoft.AspNetCore.Mvc;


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