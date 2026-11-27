using System.Linq.Expressions;

using Backend.Contexts;

using Microsoft.EntityFrameworkCore;

namespace Backend.Repos;

public class EFCoreRepository<T>(GSContext context) : IRepository<T> where T : class
{
    private readonly DbSet<T> _set = context.Set<T>();

    public void Add(T entity) => _set.Add(entity);
    public void Update(T entity) => _set.Update(entity);
    public void Delete(T entity) => _set.Remove(entity);
    public async Task<int> SaveAsync() => await context.SaveChangesAsync();

    public async Task<T?> FirstAsync(Expression<Func<T, bool>> selector, params Expression<Func<T, object>>[] includes)
    {
        IQueryable<T> query = _set;
        foreach (var include in includes)
        {
            query = query.Include(include);
        }
        return await query.FirstOrDefaultAsync(selector);
    }

    public async Task<ICollection<T>> ManyAsync(Expression<Func<T, bool>> selector, params Expression<Func<T, object>>[] includes)
    {
        IQueryable<T> query = _set.Where(selector);
        foreach (var include in includes)
        {
            query = query.Include(include);
        }
        return await query.ToArrayAsync();
    }
}
