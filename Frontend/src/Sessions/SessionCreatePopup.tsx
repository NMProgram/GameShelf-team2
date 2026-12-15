import { useState } from "react";

import type { CreateSessionRequest } from "../API/gameSessions";
import * as gameSessionAPI from "../API/gameSessions";

import FormPopup from "../Components/FormPopup";
import Field from "../FormComponents/Field";

const TEMP_MEMBER_ID = "c0000000-0000-0000-0000-000000000001";

export function SessionCreatePopup({ onClose, onCreated }: { onClose: () => void, onCreated: () => void}) {
    const [runtimeError, setRuntimeError] = useState<string | null>(null);
    const [session, setSession] = useState<CreateSessionRequest> ({
        hostID: TEMP_MEMBER_ID,
        title: "",
        startTime: "",
        place: "",
        seatCapacity: 2,
    })

    function getRuntimeError(session: CreateSessionRequest) {
        if (new Date(session.startTime) <= new Date()) {
            return "Sessions must start in the future";
        }

        if (session.seatCapacity < 2) {
            return "A session must have atleast 2 seats";
        }

        return null
    }

    const postSession = (session: CreateSessionRequest) => gameSessionAPI.create(session)
    .then(() => onCreated())
    .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to create session"));

    function handleSubmit() {
        const runtimeError = getRuntimeError(session)
        if (runtimeError) {
            setRuntimeError(runtimeError)
            return
        }
        postSession(session)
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
            title="Create Session"
            buttonText="Create"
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