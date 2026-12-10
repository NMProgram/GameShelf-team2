import styles from '../CSS/Login.module.css';
import { Link } from 'react-router'

export function Login() {
    return (
        <>
        <title>Log in | Register</title>
        <div className={styles.borderA}>
            <h2 id={styles.borderTitle}>Log in</h2>

            <form>
                <input type="email" placeholder="Emailaddress" required/><br/>
                <input type="password" placeholder="Password" required/><br/>
                <input type="submit" value="Log in"/>
            </form>
        </div>

        <h4 id={styles.loginInLink}>Don't have an account yet? <Link to="/signup"> Sign up!</Link></h4>
        
        </>
    )
}

export default Login
