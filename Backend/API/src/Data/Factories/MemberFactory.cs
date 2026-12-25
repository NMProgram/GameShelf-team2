namespace Backend.Contexts.Factories;

using Models;

public static class MemberFactory
{
    public static readonly Member Qiqi = new Member
    {
        Name = "qiqi",
        Password = "JSKDDJKJIOJIOJIO",
        Email = "some@email.com",
        RoleID = RoleFactory.Member.ID,
        Role = RoleFactory.Member,
    };

    public static readonly Member John = new Member
    {
        Name = "John",
        Password = "IHateThis",
        Email = "no@gmail.com",
        RoleID = RoleFactory.Member.ID,
        Role = RoleFactory.Member
    };

    public static readonly Member Anna = new Member
    {
        Name = "Anna",
        Password = "Admin123",
        Email = "admin@gmail.com",
        RoleID = RoleFactory.Admin.ID,
        Role = RoleFactory.Admin
    };
}
