
import { useState } from 'react';
import './Login.css';
import { Link } from 'react-router-dom'

export function Login() {
    const [count, setCount] = useState(0)


    return (
        <>
        <title>Log in | Register</title>
        <header>
            <h4 id='headerTitle'>GameShelf</h4>
        </header>

        <div className='borderA'>
            <h2 id='borderTitle'>Log in</h2>

            <form>
                <input type="email" placeholder="E-mailadres" required/><br/>
                <input type="password" placeholder="Password" required/><br/>
                <input type="submit" value="Log in"/>
            </form>
        </div>

        <h4 id="loginInLink">Don't have an account yet? <Link to="/signup"> Sign up!</Link></h4>
        
        </>
    )
}

export default Login
