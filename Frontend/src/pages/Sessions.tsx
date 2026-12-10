import useFetch from "../Hooks/useFetch";
import { useState } from "react";
import * as gameSessionsAPI from "../API/gameSessions"
import type { GameSession } from "../Types/GameSession"
import { SessionPopup } from "../Components/SessionPopup"
import { SessionSignupPopup } from "../Components/SessionSignupPopup"
import { CreateSessionPopup } from "../Components/CreateSessionPopup"
import styles from "../CSS/Sessions.module.css"

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
}

function SessionCard({ session, onOpen, onSignup }: { session: GameSession, onOpen: () => void, onSignup: () => void }) {
    return (
        <div className={styles.sessionCard} onClick={onOpen} role="button" onKeyDown={e => { if (e.key === "Enter") onOpen()}}>
            <h2>{session.title}</h2>
            <p>{session.place}</p>

            <div className={styles.sessionCardFooter}>
                <span className={styles.sessionCardSeats}>
                    <p>{session.confirmedSeats}/{session.seatCapacity}</p>
                </span>
                <button className={styles.sessionCardSignup} onClick={e => { e.stopPropagation(); onSignup() }}>
                    Sign Up
                </button>
            </div>
            <p className={styles.sessionCardDate}>{formatDate(session.startTime)}</p>
        </div>
    )
}

function CreateSessionCard({ onCreate }: { onCreate: () => void }) {
    return (
        <div className={styles.createSessionCard}>
            <h2>New Session</h2>
            <button className={styles.createSessionButton} onClick={onCreate}>
                Create
            </button>
        </div>
    )
}

export default function Sessions() {
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [selectedSignupId, setSelectedSignupId] = useState<string | null>(null)
    const [showCreate, setShowCreate] = useState(false)
    const [reloadCount, setReloadCount] = useState(0) 

    const { 
        data: gameSession, 
        error, 
        loading, 
    } = useFetch<GameSession[]>(() => gameSessionsAPI.getAll(), [reloadCount])
    
    if (loading)
    {
        return <p>Loading Sessions...</p>
    }

    if (!gameSession)
    {
        return <p>{error ?? "Session not found."}</p>
    }

    function handleCreated() {
        setShowCreate(false)
        setReloadCount(count => count + 1)
    }

    function handleSignup() {
        setReloadCount(count => count + 1)
    }

    function openSignupPopup(id: string) {
        setSelectedId(null)
        setSelectedSignupId(id)
    }

    return (
        <main className={styles.sessionsMain}>
            <div className={styles.sessionsHeading}>
                <h2>Sessions</h2>
                <p>Date</p>
            </div>

            <div className={styles.sessionsContainer}>
                <CreateSessionCard onCreate={() => setShowCreate(true)}></CreateSessionCard>
                {gameSession.map(gameSession => (
                    <SessionCard
                        key={gameSession.id}
                        session={gameSession}
                        onOpen={() => setSelectedId(gameSession.id)}
                        onSignup={() => setSelectedSignupId(gameSession.id)}
                    />
                ))}
            </div>

            {selectedId && (
                <SessionPopup sessionId={selectedId} onClose={() => setSelectedId(null)} onSignup={() => openSignupPopup(selectedId)} />
            )}

            {selectedSignupId && (
                <SessionSignupPopup sessionId={selectedSignupId} onClose={() => setSelectedSignupId(null)} onSignup={handleSignup}/>
            )}

            {showCreate && (
                <CreateSessionPopup onClose={() => setShowCreate(false)} onCreated={handleCreated} />
            )}
        </main>
    )
}
