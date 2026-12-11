import useLoad from "../Hooks/useLoad";
import { useState } from "react";

import type { GameSessionDetail } from "../Types/GameSession"
import type { Game } from "../Types/Game"
import * as gameSessionsAPI from "../API/gameSessions"
import * as gameAPI from "../API/games"

import Popup from "./Popup"
import Field from "../FormComponents/Field"
import ErrorMessage from "../FormComponents/ErrorMessage";
import styles from "../CSS/Popup.module.css"

const TEMP_MEMBER_ID = "c0000000-0000-0000-0000-000000000001"

export function SessionSignupPopup({ sessionId, onClose, onSignup }: { sessionId: string, onClose: () => void, onSignup: () => void }) {
    const [broughtGame, setBroughtGame] = useState<Game | null>(null)
    const [signedUp, setSignedUp] = useState(false)
    const [runtimeError, setRuntimeError] = useState<string | null>(null);

    const {
        value: session,
        error,
        loading
    } = useLoad<GameSessionDetail>(() => gameSessionsAPI.getById(sessionId), [sessionId])

    // This should be changed later to only Get games that the member owns.
    const { value: memberGames } = useLoad<Game[]>(gameAPI.getAll)

    const postSignup = (game: Game | null) => gameSessionsAPI.signUp(sessionId, {memberID: TEMP_MEMBER_ID, broughtGame: game})
    .then(() => {
        setSignedUp(true) 
        onSignup()
    })
    .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to signup"));

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        setRuntimeError(null)
        postSignup(broughtGame)
    }

    function selectGame(id: string) {
        const game = (memberGames ?? []).find(g => g.id == id)
        setBroughtGame(game ?? null)
    }

    const gameInput = (id: string) =>
        <select
            id={id}
            name="broughtGame"
            value={broughtGame?.id ?? ""}
            onChange={e => selectGame(e.target.value)}
        >
            <option value="">No Game</option>
            {(memberGames ?? []).map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>

    return (
        <Popup onClose={onClose}>
            {loading && <p>Loading session...</p>}
            {!loading && !session && <p>{error ?? "Session not found"}</p>}

            {session && (
                <>
                    <h2>{session.title} - Signup</h2>
                    <form onSubmit={handleSubmit}> 
                        <Field label="What game will you bring?">{gameInput}</Field>

                        {signedUp && <p>You've signed up!</p>}
                        <ErrorMessage value={runtimeError} />

                        <div className={styles.formFooter}>
                            <button type="submit" className={styles.signupButton}>
                                Sign Up
                            </button>
                        </div>

                    </form>
                </>
            )}
        </Popup>
    )
}