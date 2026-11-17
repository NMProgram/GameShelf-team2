
import { useState } from 'react';
import './Login.css';
import { Link } from 'react-router-dom'

export function Login() {
    const [count, setCount] = useState(0)
    // const [game, setGame] = useState({
    // 	name: "",
    // 	publisher: "",
    // 	releaseDate: "0001/01/01",
    // 	playerCount: new Range(1, 2),
    // 	description: "Some description",
    // 	image: new Blob()
    // })

    return (
        <>
        <title>Log in | Register</title>
        <header>
            <h4 id='headerTitle'>GameShelf</h4>
        </header>

        <div className='borderA'>
            <h2 id='borderTitle'>Log in</h2>

            <form>
                <input type="text" placeholder="E-mailadres"/><br/>
                <input type="password" placeholder="Password"/><br/>
                <input type="submit" value="Log in"/>
            </form>
        </div>

        <h4>Don't have an account yet?</h4>
        <Link to="/signup">Sign up!</Link>
        </>
    )
}

export default Login
