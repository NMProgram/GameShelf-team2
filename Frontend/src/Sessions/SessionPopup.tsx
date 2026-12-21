import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";

import type { GameSessionDetail, Signup } from "../Types/GameSession"
import { SessionFormPopup } from "./SessionFormPopup"
import * as gameSessionsAPI from "../API/gameSessions"

import { PopupButton } from "../Components/Buttons";

import PopupDialog from "../Components/Popup"
import CardPopup from "../Cards/CardPopup"
import styles from "../CSS/Popup.module.css"

function formatDateTime(iso: string) {
    return new Date(iso).toLocaleString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'
    })
}

function SignupList({ signups }: { signups: Signup[] }) {
    if (signups.length === 0) {
        return <p>No signups yet</p>
    }

    return (
        <ol className={styles.signupList}>
            {signups.map(signup => (
                <li key={signup.member.id}>
                    <span>{signup.member.name}</span>
                    {signup.broughtGame && (
                        <span className={styles.broughtGame}> ({signup.broughtGame.name})</span>
                    )}
                </li>
            ))}
        </ol>
    )
}

export function SessionPopup({ sessionId, onDelete, onClose, onSignup, onRemoveSignup, onUpdate}: { sessionId: string, onDelete: () => void, onClose: () => void, onSignup: () => void, onRemoveSignup: () => void, onUpdate: () => void }) {
    const { user } = useAuth()
    const [reloadCount, setReloadCount] = useState(0)
    const [runtimeError, setRuntimeError] = useState<string | null>(null);
    const [editing, setEditing] = useState(false)

    const isAdmin = user?.role.name === "Admin"

    const {
        value: session,
        error,
    } = useLoad<GameSessionDetail>(() => gameSessionsAPI.getById(sessionId), [sessionId, reloadCount])

    if (error) {
        return (
            <PopupDialog popup={{onClose}}>
                <p>{error}</p>
            </PopupDialog>
        )
    }

    if (!session) {
        return (
            <PopupDialog popup={{onClose}}>
                <p>{"Loading session..."}</p>
            </PopupDialog>
        )
    }

    function handleRemoveSignup() {
        gameSessionsAPI.removeSignup(sessionId, user!.id)
            .then(() => {
                setReloadCount(count => count + 1);
                onRemoveSignup();
            })
            .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to remove signup"))
    }

    function handleDelete() {
        gameSessionsAPI.deleteSession(sessionId)
            .then(() => {
                setReloadCount(count => count + 1);
                onDelete();
            })
            .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to delete session"))
    }

    const isSignedUp = session.confirmed.some(signup => signup.member.id === user?.id)|| session.waitingList.some(signup => signup.member.id === user?.id)

    if (editing) {
        return (
            <SessionFormPopup
                existingSession={session}
                onClose={() => setEditing(false)}
                onSaved={() => {
                    setEditing(false)
                    setReloadCount(count => count + 1)
                    onUpdate()
                }}
            />
        )
    }

    return (
        <CardPopup
            title={session.title}
            buttons={
                <>
                    {isSignedUp && (
                        <PopupButton onClick={handleRemoveSignup}>Remove Signup</PopupButton>
                    )}
                    <PopupButton onClick={onSignup}>Sign up</PopupButton>
                </>
            }
            actionButtons={ isAdmin && (
                <>
                    <button className={styles.actionButton} onClick={() => setEditing(true)}>✏️</button>
                    <button className={styles.close} onClick={handleDelete}>🗑️</button>
                </>
            )}
            error={runtimeError}
            onClose={onClose}
        >

            {session.isCancelled && <p className={styles.cancelled}>Cancelled</p>}

            <div className={styles.info}>
                <p>{session.place}</p>
                <p>{formatDateTime(session.startTime)}</p>
            </div>

            <h3>Signed up ({session.confirmed.length}/{session.seatCapacity})</h3>
            <SignupList signups={session.confirmed} />

            <h3>Waiting list ({session.waitingList.length})</h3>
            <SignupList signups={session.waitingList} />
        </CardPopup>
    )
}
