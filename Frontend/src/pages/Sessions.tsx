import useFetch from "../Hooks/useFetch";
import { useParams } from "react-router";
import * as gameSessionsAPI from "../API/gameSessions"
import type { GameSession } from "../Types/GameSession"
import styles from "./Sessions.module.css"

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
}

function SessionCard({session}: { session: GameSession }) {
    return (
        <div className={styles.sessionCard}>
            <h2>{session.title}</h2>
            <p>{session.place}</p>

            <div className={styles.sessionCardFooter}>
                <span className={styles.sessionCardSeats}>
                    <p>0/{session.seatCapacity}</p>
                </span>
                <button className={styles.sessionCardSignup}>
                    Sign Up
                </button>
            </div>
            <p>{formatDate(session.startTime)}</p>
        </div>
    )
}

export function Sessions() {
    const { 
        data: gameSession, 
        error: error, 
        loading: loading 
    } = useFetch<GameSession[]>(() => gameSessionsAPI.getAll(), [])
    
    if (loading)
    {
        return <p>Loading Game...</p>
    }

    if (!gameSession)
    {
        return <p>{error ?? "Game not found."}</p>
    }

    return (
        <main className={styles.sessionsMain}>
            <div className={styles.sessionsHeading}>
                <h2>Sessions</h2>
                <p>Date</p>
            </div>

            <div className={styles.sessionsContainer}>
                {gameSession?.map(gameSession => (
                    <SessionCard key={gameSession.id} session={gameSession} />
                ))}
            </div>
        </main>
    )
}
