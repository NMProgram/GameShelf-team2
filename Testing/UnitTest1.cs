using Backend.Models;

namespace Testing;

public class UnitTest1
{
    [Fact]
    public void Test1()
    {
        Game game = new Game() { Name = "", Publisher = "" };
    }
}
