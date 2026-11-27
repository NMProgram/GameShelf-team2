using System.Linq.Expressions;

using Backend.Repos;

namespace Testing.Stubs;

public class TestRepository<T>(params List<T> values) : IRepository<T> where T : class
{
    public void Add(T entity) => throw new NotImplementedException();

    public void Delete(T entity) => throw new NotImplementedException();

    public async Task<T?> FirstAsync(Expression<Func<T, bool>> selector, params Expression<Func<T, object>>[] includes) => values.FirstOrDefault(selector.Compile());

    public Task<ICollection<T>> ManyAsync(Expression<Func<T, bool>> selector, params Expression<Func<T, object>>[] includes)
    {
        throw new NotImplementedException();
    }

    public Task<int> SaveAsync()
    {
        throw new NotImplementedException();
    }

    public void Update(T entity)
    {
        throw new NotImplementedException();
    }
}
