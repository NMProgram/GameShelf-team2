namespace Backend;

using Backend.Exceptions;

using Contexts;

using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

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

        app.UseCors();

        app.UseExceptionHandler();

        app.Run();
    }

    static WebApplication Initialize(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        builder.Services.AddControllers();

        string conString = builder.Configuration.GetConnectionString("DefaultConnection") ??
            throw new InvalidOperationException("Connection string was not found.");
        builder.Services.AddDbContext<GSContext>(options => options.UseNpgsql(conString));
        builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
            policy
            .WithOrigins($"http://localhost:{Environment.GetEnvironmentVariable("VITE_PORT")}")
            .WithHeaders("Content-Type")
            .WithMethods("DELETE")));
        HandleServices(builder);

        return builder.Build();
    }

    static IServiceCollection HandleServices(WebApplicationBuilder builder) => builder.Services
    .AddScoped(typeof(IRepository<>), typeof(EFCoreRepository<>))
    .AddScoped<IGameService, GameService>()
    .AddScoped<IMemberService, MemberService>()
    .AddScoped<IGenreService, GenreService>()
    .AddScoped<IPasswordHasher<Member>, PasswordHasher<Member>>()
    .AddScoped<IGameSessionService, GameSessionService>()
    .AddScoped<ISessionSignupService, SessionSignupService>()
    .AddProblemDetails()
    .AddExceptionHandler<StatusExceptionHandler>();



}


