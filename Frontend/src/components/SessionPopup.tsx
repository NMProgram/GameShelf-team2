import useFetch from "../Hooks/useFetch";
import { useState } from "react";
import * as gameSessionsAPI from "../API/gameSessions"
import type { GameSessionDetail, Signup } from "../Types/GameSession"
import { SessionSignupPopup } from "../components/SessionSignupPopup"
import styles from "./SessionPopup.module.css"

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
                // Needs to ID to MemberName later
                <li key={signup.memberID}>
                    <span>{signup.memberID.slice(0, 8)}</span>
                    {signup.broughtGame && (
                        <span className={styles.broughtGame}> ({signup.broughtGame})</span>
                    )}
                </li>
            ))}
        </ol>
    )
}

export function SessionPopup({ sessionId, onClose }: { sessionId: string, onClose: () => void}) {
    const [reloadKey, setReloadKey] = useState(0)
    const [selectedSignupId, setSelectedSignupId] = useState<string | null>(null)

    const {
        data: session,
        error,
        loading
    } = useFetch<GameSessionDetail>(() => gameSessionsAPI.getById(sessionId), [sessionId, reloadKey])

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.popup} onClick={e => e.stopPropagation()}>
                <button className={styles.close} onClick={onClose}>x</button>

                {loading && <p>Loading session...</p>}
                {!loading && !session && <p>{error ?? "Session not found"}</p>}

                {session && (
                    <>
                        <h2>{session.title}</h2>
                        <div className={styles.info}>
                            <p>{session.place}</p>
                            <p>{formatDateTime(session.startTime)}</p>
                        </div>

                        {session.isCancelled && <p className={styles.cancelled}>Cancelled</p>}

                        <h3>Signed up ({session.confirmed.length}/{session.seatCapacity})</h3>
                        <p><SignupList signups={session.confirmed} /></p>

                        <div>

                            <h3>Waiting list ({session.waitingList.length})</h3>
                            <p><SignupList signups={session.waitingList} /></p>
                            <button className={styles.signupButton} onClick={e => setSelectedSignupId(session.id)}>
                                Sign up
                            </button>
                        </div>
                    </>
                )}

            </div>
            {selectedSignupId && (
                <SessionSignupPopup sessionId={selectedSignupId} onClose={() => setSelectedSignupId(null)} />
            )}
        </div>
    )
}