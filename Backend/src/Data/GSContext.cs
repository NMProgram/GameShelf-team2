namespace Backend.Contexts;

using Microsoft.EntityFrameworkCore;

public class GSContext(DbContextOptions options) : DbContext(options)
{
}