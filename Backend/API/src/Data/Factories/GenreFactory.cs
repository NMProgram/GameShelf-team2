namespace Backend.Contexts.Factories;

using Models;

public static class GenreFactory
{
    public static Genre Strategy => new Genre() { Name = "Strategy" };
    public static Genre Action => new Genre() { Name = "Action" };
    public static Genre Family => new Genre() { Name = "Family" };
}
