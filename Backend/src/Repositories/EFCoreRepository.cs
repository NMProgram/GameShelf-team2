using System.Linq.Expressions;
using Backend.Contexts;
using Microsoft.EntityFrameworkCore;

namespace Backend.Repos;

public class EFCoreRepository<T>(GSContext context) : IRepository<T> where T : class
{
    private readonly DbSet<T> _set = context.Set<T>();

    public void Add(T entity) => context.Add(entity);
    public void Update(T entity) => context.Update(entity);
    public void Delete(T entity) => context.Remove(entity);
    public async Task<int> SaveAsync() => await context.SaveChangesAsync();

    public async Task<T?> FirstAsync(Expression<Func<T, bool>> selector) => await _set.FirstOrDefaultAsync(selector);
    public async Task<ICollection<T>> ManyAsync(Expression<Func<T, bool>> selector) => await _set.Where(selector).ToArrayAsync();
}