namespace Backend.Contexts.Factories;

using Models;

public static class MemberFactory
{
    public static Member Qiqi => new Member
    {
        Name = "qiqi",
        Password = "JSKDDJKJIOJIOJIO",
        Email = "some@email.com",
        Role = RoleFactory.Member
    };

    public static Member John => new Member
    {
        Name = "John",
        Password = "IHateThis",
        Email = "no@gmail.com",
        Role = RoleFactory.Member
    };

    public static Member Anna => new Member
    {
        Name = "Anna",
        Password = "Admin123",
        Email = "admin@gmail.com",
        Role = RoleFactory.Admin
    };
}
