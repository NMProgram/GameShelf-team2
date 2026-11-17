
import { useState } from 'react'
import { Link } from 'react-router-dom'

export function Signup() {
    const [count, setCount] = useState(0)


    return (
        <>
        <title>Register</title>
        <header>
            <h4 id='headerTitle'>GameShelf</h4>
        </header>

        <div className='borderA'>
            <h2 id='borderTitle'>Register</h2>

            <form>
                <input type="email" placeholder="E-mailadres" required/><br/>
                <input type="text" placeholder="Name" required/><br/>
                <input type="password" placeholder="Password" required/><br/>
                <input type="password" placeholder="Repeat Password" required/><br/>
                <input type="submit" value="Sign up"/>
            </form>
        </div>

        <h4>Already have an account?</h4>
        <Link to="/">Log in</Link>
        </>
    )
}

export default Signup
