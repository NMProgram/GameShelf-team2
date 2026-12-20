import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";

import type { GameSessionDetail } from "../Types/GameSession"
import type { Game } from "../Types/Game"
import * as gameSessionsAPI from "../API/gameSessions"
import * as gameAPI from "../API/games"

import PopupOverlay from "../Components/Popup"
import FormPopup from "../Components/FormPopup"
import Field from "../FormComponents/Field"


export function SessionSignupPopup({ sessionId, onClose, onSignup }: { sessionId: string, onClose: () => void, onSignup: () => void }) {
    const { user } = useAuth()
    const [broughtGame, setBroughtGame] = useState<Game | null>(null)
    const [signedUp, setSignedUp] = useState(false)
    const [runtimeError, setRuntimeError] = useState<string | null>(null);

    const {
        value: session,
        error,
    } = useLoad<GameSessionDetail>(() => gameSessionsAPI.getById(sessionId), [sessionId])

    // This should be changed later to only Get games that the member owns.
    const { value: memberGames } = useLoad<Game[]>(gameAPI.getAll)

    const postSignup = (game: Game | null) => gameSessionsAPI.signUp(sessionId, {memberID: user!.id, broughtGame: game})
    .then(() => {
        setSignedUp(true) 
        onSignup()
    })
    .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to signup"));

    function handleSubmit() {
        if (!user) {
            setRuntimeError("You need to be logged in to create a session")
            return
        }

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

    if (!session) {
        return (
            <PopupOverlay popup={{onClose}}>
                <p>{error ?? "Loading session..."}</p>
            </PopupOverlay>
        )
    }

    return (
        <FormPopup
            title={`${session.title} - Signup`}
            buttonText="Sign Up"
            error={runtimeError}
            onSubmit={handleSubmit}
            onClose={onClose}
        >
            <Field label="What game will you bring?">{gameInput}</Field>
            {signedUp && <p>You've signed up!</p>}
        </FormPopup>
    )
}
