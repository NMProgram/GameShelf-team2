
import { useState } from 'react'
import { Link } from 'react-router-dom'

export function Signup() {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // const [signupError, setSignupError] = useState<string | null>(null);

    const validateUppercase = /[A-Z]/.test(password);
    const validateLowercase = /[a-z]/.test(password);
    const validateDigits = /[0-9]/.test(password);
    const validateSpecialChar = /[@!#$&?.]/.test(password)
    const doPasswordsMatch: boolean = password === confirmPassword && confirmPassword !== "";

    let signupError: string = "";

    if(password !== "" && validateUppercase === false){
        signupError = "Password must contain atleast one uppercase letter."
    }

    else if(password !== "" && validateLowercase === false){
        signupError = "Password must contain atleast one lowercase letter."
    }

    else if(password !== "" && validateDigits === false){
        signupError = "Password must contain atleast one digit."
    }

    else if(password !== "" && validateSpecialChar === false){
        signupError = "Password must contain atleast one special character (@!#$&?.)."
    }

    else if(password !== "" && doPasswordsMatch === false){
        signupError = "Passwords do not match."
    }
    const isEmailEmpty = email === "" || email === null;
    const isNameEmpty = name === "" || name === null;
    const isPasswordValid: boolean = validateSpecialChar && validateDigits && validateLowercase && validateUppercase;


    return (
        <>
        <title>Register</title>
        <header>
            <h4 id='headerTitle'>GameShelf</h4>
        </header>

        <div className='borderA'>
            <h2 id='borderTitle'>Register</h2>

            <form>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mailadres" required
                style= {{border: isEmailEmpty ? "1px solid lightgray" : "1px solid green"}}/><br/>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)}placeholder="Name" required
                style= {{border: isNameEmpty ? "1px solid lightgray" : "1px solid green"}}/><br/>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}placeholder="Password" required minLength={8} maxLength={50}
                style= {{border: confirmPassword === "" ? "1px solid lightgray" : isPasswordValid ? "1px solid green" : "1px solid red"}}/><br/>
                {signupError && (<p style={{ color: "red" }}>{signupError}</p>)}
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Repeat Password" required
                style= {{border: confirmPassword === "" ? "1px solid lightgray" : doPasswordsMatch ? "1px solid green" : "1px solid red"}}/><br/>
                <input type="submit" value="Sign up" />
                {/* {signupError !== null ? <input type="submit" value="Sign up" /> : } */}
            </form>
        </div>

        <h4 id="loginInLink">Already have an account? <Link to="/">Log in</Link> </h4>
        </>
    )
}

export default Signup
