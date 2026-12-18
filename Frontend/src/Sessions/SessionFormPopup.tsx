import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";

import type { UpdateSessionRequest } from "../API/gameSessions";
import type { GameSession } from "../Types/GameSession";
import * as gameSessionAPI from "../API/gameSessions";

import FormPopup from "../Components/FormPopup";
import Field from "../FormComponents/Field";

export function SessionFormPopup({ onClose, onSaved, existingSession }: { onClose: () => void, onSaved: () => void, existingSession?: GameSession }) {
    const { user } = useAuth()
    const [runtimeError, setRuntimeError] = useState<string | null>(null);
    const [session, setSession] = useState<UpdateSessionRequest> ({
        title: existingSession?.title ?? "",
        startTime: existingSession?.startTime.slice(0, 16) ?? "",
        place: existingSession?.place ?? "",
        seatCapacity: existingSession?.seatCapacity ?? 2,
    })

    function getRuntimeError(session: UpdateSessionRequest) {
        if (new Date(session.startTime) <= new Date()) {
            return "Sessions must start in the future";
        }

        if (session.seatCapacity < 2) {
            return "A session must have atleast 2 seats";
        }

        return null
    }

    const postSession = (session: UpdateSessionRequest) => gameSessionAPI.create({...session, hostID: user!.id, })
        .then(() => onSaved())
        .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to create session"));

    const putSession = (sessionId: string, session: UpdateSessionRequest) => gameSessionAPI.updateSession(sessionId, session)
        .then(() => onSaved())
        .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to update session"));

    function handleSubmit() {
        if (!user) {
            setRuntimeError("You need to be logged in to create a session")
            return
        }

        const runtimeError = getRuntimeError(session)
        if (runtimeError) {
            setRuntimeError(runtimeError)
            return
        }

        const request = { ...session, startTime: new Date(session.startTime).toISOString() }
        if (existingSession) {
            putSession(existingSession.id, request)
        }
        else {
            postSession(request)
        }
        
    }

    const titleInput = (id: string) =>
        <input
            id={id}
            name="title"
            value={session.title}
            required
            onChange={e => setSession({ ...session, title: e.target.value })}
        />

    const placeInput = (id: string) =>
        <input
            id={id}
            name="place"
            value={session.place}
            required
            onChange={e => setSession({ ...session, place: e.target.value })}
        />

    const startTimeInput = (id: string) =>
        <input
            type="datetime-local"
            id={id}
            name="startTime"
            value={session.startTime}
            required
            onChange={e => setSession({ ...session, startTime: e.target.value })}
        />

    const seatCapacityInput = (id: string) =>
        <input
            type="number"
            id={id}
            name="seatCapacity"
            value={session.seatCapacity}
            required
            min={2}
            onChange={e => setSession({ ...session, seatCapacity: Number(e.target.value) })}
        />

    return (
        <FormPopup
            title={existingSession ? "Edit Session" : "Create Session"}
            buttonText={existingSession ? "Update" : "Create"}
            error={runtimeError}
            onSubmit={handleSubmit}
            onClose={onClose}
        >
            <Field label="Title: ">{titleInput}</Field>
            <Field label="Place: ">{placeInput}</Field>
            <Field label="Start Time: ">{startTimeInput}</Field>
            <Field label="Seats: ">{seatCapacityInput}</Field>
        </FormPopup>
    )
}