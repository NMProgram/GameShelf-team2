namespace Backend.Contexts.Factories;

using Models;

public static class GenreFactory
{
    public static readonly Genre Strategy = new Genre() { Name = "Strategy" };
    public static readonly Genre Action = new Genre() { Name = "Action" };
    public static readonly Genre Family = new Genre() { Name = "Family" };
}
