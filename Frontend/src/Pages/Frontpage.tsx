import { Link, Outlet } from "react-router"

import styles from "../CSS/FrontPage.module.css";

export default function FrontPage() {
    return (
        <div className={styles.about}>
            <section>
                <h1>Welcome!</h1>
                <p>
                    <b>GameShelf</b> is a board game club dedicated to hosting game sessions, trading games and lending games.<br />
                </p>
            </section>
            <section>
                <h2>Members</h2>
                <p>
                    <b>Members</b> are people like you; users that hold a collection of games.<br />
                    They are able to make trades, lend games and host their own game sessions.<br />
                    To sign up yourself, go to the <Link to="login">Login</Link> tab.<br />
                    Members can be found under the <Link to="members">Members</Link> tab.
                </p>
            </section>
            <section>
                <h2>Games</h2>
                <p>
                    <b>Games</b> can be viewed, owned and added by members. <br />
                    They can also be traded on the <Link to="trades">Trades</Link> tab.<br />
                    These can be viewed under the <Link to="games">Games</Link> tab.
                </p>
            </section>
            <section>
                <h2>Game Sessions</h2>
                <p>
                    <b>Game Sessions</b> are hosted sessions to play games brought by signees.<br />
                    A specified number of members can participate in such a session.<br />
                    Extra members will be put on a waitlist in case a signee undoes their signup.<br />
                    Game Sessions can be found under the <Link to="sessions">Sessions</Link> tab.
                </p>
            </section>
            <section>
                <h2>Sounds interesting?</h2>
                <p>
                    You can sign up by going to the <Link to="login">Login</Link> tab and selecting <i>Sign Up</i>,
                    or by clicking <Link to="signup">here</Link>.
                </p>
            </section>
        </div>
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
