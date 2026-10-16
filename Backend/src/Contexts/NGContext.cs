namespace Backend.Contexts;

using Models;
using Microsoft.EntityFrameworkCore;

public class NGContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<User> Users { get; set; }
}