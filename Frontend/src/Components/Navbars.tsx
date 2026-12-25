import { Link } from "react-router"
import styles from "../CSS/Navbars.module.css"

export function TopNav() {
    return (
        <nav className={styles.top}>
            <Link to="members">Members</Link>
            <Link to="games">Games</Link>
            <Link to="sessions">Sessions</Link>
            <Link to="trades">Trades</Link>
            <Link to="login" id={styles.login}>Login</Link>
        </nav>
    )
}
