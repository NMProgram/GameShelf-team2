namespace Backend.Contexts.Factories;

using Models;

public static class GameFactory
{
    public static readonly Game Cardguard = new Game
    {
        ID = Guid.NewGuid(),
        Name = "Cardguard",
        Publisher = "Wisozk and Sons",
        ReleaseYear = 1981,
        MinPlayers = 3,
        MaxPlayers = 11,
        Description = "Quis augue luctus tincidunt nulla mollis molestie lorem quisque ut erat curabitur gravida nisi at nibh in hac habitasse platea."
    };

    public static readonly Game Viva = new Game
    {
        ID = Guid.NewGuid(),
        Name = "Viva",
        Publisher = "Huels LLC",
        ReleaseYear = 1998,
        MinPlayers = 1,
        MaxPlayers = 2,
        Description = "Lectus in quam fringilla rhoncus mauris enim leo rhoncus sed vestibulum sit amet cursus."
    };

    public static readonly Game TresZap = new Game
    {
        ID = Guid.NewGuid(),
        Name = "Tres#Zap",
        Publisher = "Kunze-Grant",
        ReleaseYear = 1999,
        MinPlayers = 6,
        MaxPlayers = 8,
        Description = "Nunc viverra dapibus nulla suscipit ligula in lacus curabitur at ipsum ac tellus semper interdum mauris ullamcorper purus sit amet nulla quisque arcu libero rutrum ac lobortis vel dapibus at."
    };
}
