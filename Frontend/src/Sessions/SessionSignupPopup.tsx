import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";

import type { GameSessionDetail } from "../Types/GameSession"
import type { Game } from "../Types/Game"
import * as gameSessionsAPI from "../API/gameSessions"
import * as gameAPI from "../API/games"

import PopupDialog from "../Components/Popup"
import FormPopup from "../Components/FormPopup"
import { SelectField } from "../FormComponents/Field"


export function SessionSignupPopup({ sessionId, onClose, onSignup }: { sessionId: string, onClose: () => void, onSignup: () => void }) {
    const { user } = useAuth()
    const [broughtGame, setBroughtGameID] = useState<{id: string | null}>({
        id: null
    })
    const [signedUp, setSignedUp] = useState(false)
    const [runtimeError, setRuntimeError] = useState<string | null>(null);

    const {
        value: session,
        error,
    } = useLoad<GameSessionDetail>(() => gameSessionsAPI.getById(sessionId), [sessionId])

    // This should be changed later to only Get games that the member owns.
    const { value: memberGames } = useLoad<Game[]>(gameAPI.getAll)

    if (!session) {
        return (
            <PopupDialog popup={{ onClose }}>
                <p>{error ?? "Loading session..."}</p>
            </PopupDialog>
        )
    }

    const postSignup = (id: string | null) => gameSessionsAPI.signUp(sessionId, { memberID: user!.id, broughtGameID: id })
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
        postSignup(broughtGame.id)
    }

    const gameInput = (
        <SelectField label="What game will you bring?" get={() => broughtGame && broughtGame.id} set={setBroughtGameID}>
            <option value="">No Game</option>
            {(memberGames ?? []).map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </SelectField>
    )

    return (
        <FormPopup
            title={`${session.title} - Signup`}
            buttonText="Sign Up"
            error={runtimeError}
            onSubmit={handleSubmit}
            onClose={onClose}
        >
            {gameInput}
            {signedUp && <p>You've signed up!</p>}
        </FormPopup>
    )
}
