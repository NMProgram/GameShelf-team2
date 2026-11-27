namespace Backend.Validation;

using System.ComponentModel.DataAnnotations;

[AttributeUsage(AttributeTargets.Property)]
public class ReleaseYearAttribute : ValidationAttribute
{
    public int Min { get; init; }

    protected override ValidationResult? IsValid(object? value, ValidationContext _)
    {
        ArgumentNullException.ThrowIfNull(value);
        int year = (int)value;

        if (year < Min || year > DateTime.Today.Year)
        {
            return new ValidationResult($"A release year must be from {Min} to {DateTime.Today.Year}.", ["ReleaseYear"]);
        }

        return ValidationResult.Success;
    }
}
