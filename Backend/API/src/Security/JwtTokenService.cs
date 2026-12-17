namespace Backend.Security;

using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

using Backend.Models;

using Microsoft.IdentityModel.Tokens;

public class JwtTokenService : ITokenService
{
    private readonly IConfiguration _config;

    public JwtTokenService(IConfiguration config)
    {
        _config = config;
    }

    public string CreateToken(Member member)
    {
        string key = _config["Jwt:Key"] ?? throw new InvalidOperationException("JWT Key was not set.");

        int expiryMinutes = _config.GetValue<int>("Jwt:ExpiryMinutes");

        ICollection<Claim> claims = [
            new Claim(JwtRegisteredClaimNames.Sub, member.ID.ToString()), // subject ID
            new Claim(ClaimTypes.Email, member.Email), // unique constraint
            new Claim(ClaimTypes.Role, member.Role.Name) // assigned role
        ];

        SigningCredentials credentials = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key)),
            SecurityAlgorithms.HmacSha256
        );

        JwtSecurityToken token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(expiryMinutes),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
