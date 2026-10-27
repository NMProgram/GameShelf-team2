namespace Backend.Contexts;

using Models;
using Microsoft.EntityFrameworkCore;

public class GSContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<Game> Games { get; set; }
}