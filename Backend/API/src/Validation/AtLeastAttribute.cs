namespace Backend.Validation;

using System.ComponentModel.DataAnnotations;

[AttributeUsage(AttributeTargets.Property)]
public class AtLeastAttribute(int Min) : ValidationAttribute
{
    protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
    {
        ArgumentNullException.ThrowIfNull(value);
        if ((int)value < Min)
        {
            return new ValidationResult($"{validationContext.DisplayName} must be at least {Min}.");
        }

        return ValidationResult.Success;
    }
}
