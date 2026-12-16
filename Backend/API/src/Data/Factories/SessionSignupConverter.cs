namespace Backend.Contexts.Factories;

using DTOs;

using Models;

public static class SessionSignupConverter
{
    public static SignupResponse ToResponse(SessionSignup signup) => new SignupResponse
    {
        Member = MemberConverter.ToResponse(signup.Member),
        SignedUpAt = signup.CreationDate,
        BroughtGame = signup.BroughtGame is null ? null : GameConverter.ToResponse(signup.BroughtGame)
    };
}
