import styles from '../CSS/Login.module.css';
import { Link, useNavigate } from 'react-router'
import {useState} from "react";
import { useAuth } from "../Hooks/useAuth";

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { login } = useAuth();
    const member = {email: email, password: password}

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        try {
            await login(member)
            navigate("/");
        }

        catch (error){
            if(error instanceof Error) {setError(error.message)};
        }
    }
    
    return (
        <>
        <title>Log in | Register</title>
        <div className={styles.borderA}>
            <h2 id={styles.borderTitle}>Log in</h2>

            <form onSubmit={handleSubmit}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}placeholder="Emailaddress" required/><br/>

                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}placeholder="Password" required/><br/>
                {error && <p style={{ color: "red" }}>{error}</p>}

                <input type="submit" value="Log in"/>
            </form>
        </div>

        <h4 id={styles.loginInLink}>Don't have an account yet? <Link to="/signup"> Sign up!</Link></h4>
        
        </>
    )
}

export default Login
