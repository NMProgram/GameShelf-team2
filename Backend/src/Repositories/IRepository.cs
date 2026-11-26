using System.Linq.Expressions;

namespace Backend.Repos;

public interface IRepository<TEntity> where TEntity : class
{
    void Add(TEntity entity);
    void Update(TEntity entity);
    void Delete(TEntity entity);
    Task<int> SaveAsync();
    Task<TEntity?> FirstAsync(Expression<Func<TEntity, bool>> selector, params Expression<Func<TEntity, object>>[] includes);
    Task<ICollection<TEntity>> ManyAsync(Expression<Func<TEntity, bool>> selector, params Expression<Func<TEntity, object>>[] includes);
}
