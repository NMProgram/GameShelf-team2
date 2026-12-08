import { Link, Outlet } from "react-router"
import styles from "../CSS/HeaderNav.module.css"


export default function HeaderNav() {
    return (
        <div>
            <header className={styles.header}>
                <Link to="/">GameShelf</Link>
                <nav>
                    <Link to="members">Members</Link>
                    <Link to="games">Games</Link>
                    <Link to="sessions">Sessions</Link>
                    <Link to="trades">Trades</Link>
                    <Link to="login" className={styles.login}>Login</Link>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    )
}
