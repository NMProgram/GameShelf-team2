import useFetch from "../Hooks/useFetch";
import { useState } from "react";
import * as gameSessionsAPI from "../API/gameSessions"
import type { GameSessionDetail } from "../Types/GameSession"
import Sessions from '../pages/Sessions.tsx'
import styles from "./SessionPopup.module.css"

const TEMP_MEMBER_ID = "c0000000-0000-0000-0000-000000000001"

export function SessionSignupPopup({ sessionId, onClose }: { sessionId: string, onClose: () => void }) {
    const [gameId, setGameId] = useState("")
    const [signedUp, setSignedUp] = useState(false)
    const [postError, setPostError] = useState<string | null>(null)
    const [reloadKey, setReloadKey] = useState(0)

    const {
        data: session,
        error,
        loading
    } = useFetch<GameSessionDetail>(() => gameSessionsAPI.getById(sessionId), [sessionId, reloadKey])

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setPostError(null)

        try {
            gameSessionsAPI.signUp(sessionId, TEMP_MEMBER_ID, broughtGameId || undefined)
            setSignedUp(true)
        }
        catch (err) {
            setPostError(err instanceof Error ? err.message : "Could not sign up.")
        }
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
                        <div className="info">
                            <form> 
                                <p>What game will you bring?</p>
                                <select name="game" id="game-select" className={styles.gameSelect}>
                                    <option value="">No Game</option>
                                    <option value="">Monopoly</option>
                                    <option value="">Catan</option>
                                </select>

                                <div className={styles.signupButtonDiv}>
                                    {signedUp && <p>You've signed up!</p>}
                                    <button type="submit" className={styles.signupButton} disabled={signedUp}>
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