import useFetch from "../Hooks/useFetch";
import useLoad from "../Hooks/useLoad";
import { useState } from "react";

import type { GameSessionDetail } from "../Types/GameSession"
import type { Game } from "../Types/Game"
import * as gameSessionsAPI from "../API/gameSessions"
import * as gameAPI from "../API/games"

import ErrorMessage from "../FormComponents/ErrorMessage";

import styles from "../CSS/SessionPopup.module.css"

const TEMP_MEMBER_ID = "c0000000-0000-0000-0000-000000000001"

export function SessionSignupPopup({ sessionId, onClose }: { sessionId: string, onClose: () => void }) {
    const [broughtGameID, setBroughtGameID] = useState("")
    const [signedUp, setSignedUp] = useState(false)
    const [runtimeError, setRuntimeError] = useState<string | null>(null);

    const {
        data: session,
        error,
        loading
    } = useFetch<GameSessionDetail>(() => gameSessionsAPI.getById(sessionId), [sessionId])

    const { value: games } = useLoad<Game[]>(gameAPI.getAll)

    const postSignup = (game: string) => gameSessionsAPI.signUp(sessionId, {memberID: TEMP_MEMBER_ID, broughtGameID: game || null}).then(() => {
        setSignedUp(true)
    }).catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to signup"));

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        setRuntimeError(null)
        postSignup(broughtGameID)
    }

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.popup} onClick={e => e.stopPropagation()}>
                <button className={styles.close} onClick={onClose}>x</button>

                {loading && <p>Loading session...</p>}
                {!loading && !session && <p>{error ?? "Session not found"}</p>}

                {session && (
                    <>
                        <h2>{session.title} - Signup</h2>
                        <div className={styles.info}>
                            <form onSubmit={handleSubmit}> 
                                <p>What game will you bring?</p>
                                <select name="broughtGameID" className={styles.selectGame} value={broughtGameID} onChange={e => setBroughtGameID(e.target.value)}>
                                    <option value="">No Game</option>
                                    {(games ?? []).map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                                </select>

                                <div className={styles.signupButtonDiv}>
                                    {signedUp && <p>You've signed up!</p>}
                                    <ErrorMessage value={runtimeError} />
                                    <button type="submit" className={styles.signupButton}>
                                        Confirm Signup
                                    </button>
                                </div>
                            </form>

                        </div>
                    </>
                )}

            </div>
        </div>
    )
}