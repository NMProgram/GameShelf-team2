import type { UpdateSessionRequest } from "../API/gameSessions";
import type { GameSession } from "../Types/GameSession";
import type { MemberResponse } from "../API/members";
import { useAuth } from "../Hooks/useAuth";
import * as gameSessionAPI from "../API/gameSessions"

type HandleSessionProps = {
    session: UpdateSessionRequest, 
    onSaved: () => void, 
    setRuntimeError: (err: string) => void, 
    existingSession?: GameSession | undefined
}

function getRuntimeError(props: HandleSessionProps & { user: MemberResponse | null }) {
    if (!props.user) {
        return `You need to be logged in to ${props.existingSession ? 'update' : 'create'} a session`
    }

    if (new Date(props.session.startTime) <= new Date()) {
        return "Sessions must start in the future";
    }

    return null
}

const handleError = (setError: (err: string) => void) => 
        (reason: any) => setError(reason instanceof Error ? reason.message : "Failed to process request.");

export default function handleSubmit(props: HandleSessionProps) {
    const { user } = useAuth();

    const postSession = (session: UpdateSessionRequest) => gameSessionAPI.create({...session, hostID: user!.id, })
        .then(props.onSaved)
        .catch(handleError(props.setRuntimeError));

    const putSession = (sessionId: string, session: UpdateSessionRequest) => gameSessionAPI.updateSession(sessionId, session)
        .then(props.onSaved)
        .catch(handleError(props.setRuntimeError));

    return function handleSubmit() {
        const runtimeError = getRuntimeError({...props, user})
        if (runtimeError) {
            props.setRuntimeError(runtimeError)
            return
        }

        const request = { ...props.session, startTime: new Date(props.session.startTime).toISOString() }
        if (props.existingSession) {
            putSession(props.existingSession.id, request)
        }
        else {
            postSession(request)
        }
        
    }
}
