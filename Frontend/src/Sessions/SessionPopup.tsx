import useLoad from "../Hooks/useLoad";
import { useState } from "react";

import type { GameSessionDetail, Signup } from "../Types/GameSession"
import * as gameSessionsAPI from "../API/gameSessions"

import Popup from "../Components/Popup"
import CardPopup from "../Components/CardPopup"
import styles from "../CSS/Popup.module.css"

// Member ID should use their actual member ID later and IS_ADMIN should have an actual check whether they have permissions for this.
const TEMP_MEMBER_ID = "c0000000-0000-0000-0000-000000000001";
const IS_ADMIN = true;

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
                // memberID needs to change to MemberName later
                <li key={signup.memberID}>
                    <span>{signup.memberID}</span>
                    {signup.broughtGame && (
                        <span className={styles.broughtGame}> ({signup.broughtGame.name})</span>
                    )}
                </li>
            ))}
        </ol>
    )
}

export function SessionPopup({ sessionId, onDelete, onClose, onSignup, onRemoveSignup}: { sessionId: string, onDelete: () => void, onClose: () => void, onSignup: () => void, onRemoveSignup: () => void }) {
    const [reloadCount, setReloadCount] = useState(0)
    const [runtimeError, setRuntimeError] = useState<string | null>(null);

    const {
        value: session,
        error,
    } = useLoad<GameSessionDetail>(() => gameSessionsAPI.getById(sessionId), [sessionId, reloadCount])

    if (error) {
        return (
            <Popup onClose={onClose}>
                <p>{error}</p>
            </Popup>
        )
    }

    if (!session) {
        return (
            <Popup onClose={onClose}>
                <p>{"Loading session..."}</p>
            </Popup>
        )
    }

    function handleRemoveSignup() {
        gameSessionsAPI.removeSignup(sessionId, TEMP_MEMBER_ID)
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

    const isSignedUp = session.confirmed.some(signup => signup.memberID === TEMP_MEMBER_ID)|| session.waitingList.some(signup => signup.memberID === TEMP_MEMBER_ID)

    return (
        <CardPopup
            title={session.title}
            buttons={
                <>
                    {isSignedUp && (
                        <button className={styles.popupButton} onClick={handleRemoveSignup}>Remove Signup</button>
                    )}
                    <button className={styles.popupButton} onClick={onSignup}>Sign up</button>
                </>
            }
            actionButtons={ IS_ADMIN && (
                <>
                    <button className={styles.actionButton}>✏️</button>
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