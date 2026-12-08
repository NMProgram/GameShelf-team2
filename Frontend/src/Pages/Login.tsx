import styles from '../CSS/Login.module.css';
import { Link, useNavigate } from 'react-router'
import {useState} from "react";

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();

        const response = await fetch("http://localhost:5048/api/members/login", {
            method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({email: email, password: password})});
        
        if(response.status === 401){
            setError("Incorrect username or password");
            return;
        }

        if(!response.ok) {
            console.log(response.status);
            setError("Something went wrong");
            return;
        }

        navigate("/");
        console.log("Received response:", response.status);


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
