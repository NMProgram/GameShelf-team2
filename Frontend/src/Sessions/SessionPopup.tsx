import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";

import type { GameSessionDetail, Signup } from "../Types/GameSession"
import { SessionFormPopup } from "./SessionFormPopup"
import * as gameSessionsAPI from "../API/gameSessions"

import { CloseButton, EditButton, PopupButton } from "../Components/Buttons";

import PopupDialog from "../Components/Popup"
import CardPopup from "../Cards/CardPopup"
import SessionAside from "./SessionAside";
import styles from "../CSS/Popup.module.css"

function SignupList({ signups }: { signups: Signup[] }) {
    if (signups.length === 0) {
        return <p>No signups yet</p>
    }

    return (
        <ol className={styles.signupList}>
            {signups.map(signup => <SignupItem signup={signup} />)}
        </ol>
    )
}

function SignupItem(props: {signup: Signup}) {
    return (
        <li key={props.signup.member.id}>
            <span>{props.signup.member.name}</span>
            {props.signup.broughtGame && (
                <span id={styles.broughtGame}> ({props.signup.broughtGame.name})</span>
            )}
        </li>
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

    const signupButton = isSignedUp 
        ? <PopupButton onClick={handleRemoveSignup}>Remove Signup</PopupButton> 
        : <PopupButton onClick={onSignup}>Sign up</PopupButton>;
    
    const actions = isAdmin && (
        <>
            <EditButton onClick={() => setEditing(true)} />
            <CloseButton onClick={handleDelete}>🗑️</CloseButton>
        </>
    )

    return (
        <CardPopup
            title={session.title}
            buttons={signupButton}
            actionButtons={actions}
            error={runtimeError}
            onClose={onClose}
        >

            {session.isCancelled && <p className={styles.cancelled}>Cancelled</p>}

            <SessionAside place={session.place} time={session.startTime} />

            <h3>Signed up ({session.confirmed.length}/{session.seatCapacity})</h3>
            <SignupList signups={session.confirmed} />

            <h3>Waiting list ({session.waitingList.length})</h3>
            <SignupList signups={session.waitingList} />
        </CardPopup>
    )
}
