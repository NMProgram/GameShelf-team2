import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";

import type { GameSessionDetail } from "../Types/GameSession"
import { SessionFormPopup } from "./SessionFormPopup"
import * as gameSessionsAPI from "../API/gameSessions"

import { CloseButton, EditButton, PopupButton } from "../Components/Buttons";

import PopupDialog from "../Components/Popup"
import CardPopup from "../Cards/CardPopup"
import SessionAside from "./SessionAside";
import SignupList from "./SignupList";
import ErrorMessage from "../FormComponents/ErrorMessage";

export function SessionPopup({ sessionId, reloadState, onDelete, onClose, onSignup}: { sessionId: string, reloadState: [number, () => void], onDelete: () => void, onClose: () => void, onSignup: () => void }) {
    const { user } = useAuth()
    const [reloadCount, refresh] = reloadState;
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
            .then(refresh)
            .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to remove signup"))
    }

    function handleDelete() {
        gameSessionsAPI.deleteSession(sessionId)
            .then(() => {
                refresh();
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
                    refresh()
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

            <SessionAside place={session.place} time={session.startTime} />

            {session.isCancelled && <ErrorMessage value="Cancelled" />}

            <h3>Signed up ({session.confirmed.length}/{session.seatCapacity})</h3>
            <SignupList signups={session.confirmed} />

            <h3>Waiting list ({session.waitingList.length})</h3>
            <SignupList signups={session.waitingList} />
        </CardPopup>
    )
}
