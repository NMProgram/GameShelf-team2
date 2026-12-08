import { Link, Outlet } from "react-router"

import styles from "../CSS/FrontPage.module.css";

export default function FrontPage() {
    return (
        <>
            <h1>This is fucking depressing</h1>
        </>
    )
}

export function HeaderNav() {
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
