namespace Backend.Security;

using Backend.Models;

public interface ITokenService
{
    string CreateToken(Member member);
}
