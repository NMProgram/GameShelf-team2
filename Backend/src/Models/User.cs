using System.ComponentModel.DataAnnotations;

namespace Backend.Models;

public class User
{
    public int ID { get; init; }
    public required string Name { get; init; }
}