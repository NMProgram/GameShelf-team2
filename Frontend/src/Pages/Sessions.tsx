import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import * as gameSessionsAPI from "../API/gameSessions"
import type { GameSession } from "../Types/GameSession"
import Card from "../Components/Card"
import CreateCard from "../Components/CreateCard"
import { SessionPopup } from "../Sessions/SessionPopup"
import { SessionSignupPopup } from "../Sessions/SessionSignupPopup"
import { SessionCreatePopup } from "../Sessions/SessionCreatePopup"
import styles from "../CSS/Cards.module.css"

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
}

function SessionCard({ session, onOpen, onSignup }: { session: GameSession, onOpen: () => void, onSignup: () => void }) {
    return (
        <Card title={session.title} description={session.place} onOpen={onOpen}>
            <div className={styles.cardFooter}>
                <span className={styles.cardSeats}>
                    <p>{session.confirmedSeats}/{session.seatCapacity}</p>
                </span>
                <button className={styles.cardButton} onClick={e => { e.stopPropagation(); onSignup() }}>
                    Sign Up
                </button>
            </div>
            <p className={styles.cardDate}>{formatDate(session.startTime)}</p>
        </Card>
    )
}

export default function Sessions() {
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [selectedSignupId, setSelectedSignupId] = useState<string | null>(null)
    const [showCreate, setShowCreate] = useState(false)
    const [reloadCount, setReloadCount] = useState(0) 

    const { 
        value: gameSession, 
        error, 
        loading, 
    } = useLoad<GameSession[]>(() => gameSessionsAPI.getAll(), [reloadCount])

    if (error) {
        return <p>{error}</p>
    }
    if (loading && !gameSession)
    {
        return <p>{"Loading Sessions.."}</p>
    }

    function handleCreated() {
        setShowCreate(false)
        setReloadCount(count => count + 1)
    }

    function handleDelete() {
        setSelectedId(null)
        setReloadCount(count => count + 1)
    }

    function refreshPage() {
        setReloadCount(count => count + 1)
    }

    function openSignupPopup(id: string) {
        setSelectedId(null)
        setSelectedSignupId(id)
    }

    return (
        <div className={styles.cardsMain}>
            <div className={styles.cardsHeading}>
                <h2>Sessions</h2>
                <p>Date</p>
            </div>

            <div className={styles.cardsContainer}>
                <CreateCard title="New Session" buttonText="Create" onCreate={() => setShowCreate(true)}></CreateCard>
                {gameSession?.length === 0 && <p>No sessions yet</p>}
                {gameSession?.map(gameSession => (
                    <SessionCard
                        key={gameSession.id}
                        session={gameSession}
                        onOpen={() => setSelectedId(gameSession.id)}
                        onSignup={() => setSelectedSignupId(gameSession.id)}
                    />
                ))}
            </div>

            {selectedId && (
                <SessionPopup sessionId={selectedId} onDelete={handleDelete} onClose={() => setSelectedId(null)} onSignup={() => openSignupPopup(selectedId)} onRemoveSignup={refreshPage} />
            )}

            {selectedSignupId && (
                <SessionSignupPopup sessionId={selectedSignupId} onClose={() => setSelectedSignupId(null)} onSignup={refreshPage}/>
            )}

            {showCreate && (
                <SessionCreatePopup onClose={() => setShowCreate(false)} onCreated={handleCreated} />
            )}
        </div>
    )
}
