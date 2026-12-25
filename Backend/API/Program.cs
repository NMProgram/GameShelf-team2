namespace Backend;

using System.Text;

using Backend.Exceptions;
using Backend.Security;

using Contexts;

using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

using Models;

using Repos;

using Services;

static class Program
{
    static async Task Main(string[] args)
    {
        WebApplication app = Initialize(args);
        await SeedData.InitializeAsync(app);

        app.MapControllers();

        app.UseAuthentication();
        app.UseAuthorization();

        app.UseCors();

        app.UseExceptionHandler();

        app.Run();
    }

    static WebApplication Initialize(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        builder.Services.AddControllers();

        SetupDbContext(builder);

        SetupCors(builder.Services);

        SetupAuthentication(builder);

        SetupScopedServices(builder);

        return builder.Build();
    }

    static void SetupDbContext(WebApplicationBuilder builder)
    {
        string conString = builder.Configuration.GetConnectionString("DefaultConnection") ??
            throw new InvalidOperationException("Connection string was not found.");
        builder.Services.AddDbContext<GSContext>(options => options.UseNpgsql(conString));
    }

    static void SetupCors(IServiceCollection services)
    {
        services.AddCors(options => options.AddDefaultPolicy(policy =>
            policy
            .WithOrigins($"http://localhost:{Environment.GetEnvironmentVariable("VITE_PORT")}")
            .WithHeaders("Content-Type", "Authorization")
            .WithMethods("DELETE", "PUT")));
    }

    static void SetupAuthentication(WebApplicationBuilder builder)
    {
        string jwtKey = builder.Configuration["Jwt:Key"]
            ?? throw new InvalidOperationException("Missing JWT key in configuration.");

        builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuerSigningKey = true,
                    ValidateLifetime = true,
                    ValidateIssuer = false,
                    ValidateAudience = false,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
                });

        builder.Services.AddAuthorization();
    }

    static IServiceCollection SetupScopedServices(WebApplicationBuilder builder) => builder.Services
    .AddScoped(typeof(IRepository<>), typeof(EFCoreRepository<>))
    .AddScoped<IGameService, GameService>()
    .AddScoped<IMemberService, MemberService>()
    .AddScoped<IGenreService, GenreService>()
    .AddScoped<ITradeOfferService, TradeOfferService>()
    .AddScoped<IPasswordHasher<Member>, PasswordHasher<Member>>()
    .AddScoped<IGameSessionService, GameSessionService>()
    .AddScoped<ISessionSignupService, SessionSignupService>()
    .AddScoped<ITokenService, JwtTokenService>()
    .AddProblemDetails()
    .AddExceptionHandler<StatusExceptionHandler>();
}
