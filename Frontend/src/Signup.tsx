
import { useState } from 'react'
import { Link } from 'react-router-dom'

export function Signup() {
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
        <title>Register</title>
        <header>
            <h4 id='headerTitle'>GameShelf</h4>
        </header>

        <div className='borderA'>
            <h2 id='borderTitle'>Register</h2>

            <form>
                <input type="text" placeholder="E-mailadres"/><br/>
                <input type="password" placeholder="Password"/><br/>
                <input type="password" placeholder="Repeat Password"/><br/>
                <input type="submit" value="Sign up"/>
            </form>
        </div>

        <h4>Already have an account?</h4>
        <Link to="/">Log in</Link>
        </>
    )
}

export default Signup
