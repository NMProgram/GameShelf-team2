import { useState } from "react";

import type { UpdateSessionRequest } from "../API/gameSessions";
import type { GameSession } from "../Types/GameSession";

import handleSubmit from "../Handlers/sessions";

import FormPopup from "../Components/FormPopup";
import Field from "../FormComponents/Field";

export function SessionFormPopup(props: { onClose: () => void, onSaved: () => void, existingSession?: GameSession }) {
    const [runtimeError, setRuntimeError] = useState<string | null>(null);
    const [session, setSession] = useState<UpdateSessionRequest> ({
        title: props.existingSession?.title ?? "",
        startTime: props.existingSession?.startTime.slice(0, 16) ?? "",
        place: props.existingSession?.place ?? "",
        seatCapacity: props.existingSession?.seatCapacity ?? 2,
    })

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
            title={props.existingSession ? "Edit Session" : "Create Session"}
            buttonText={props.existingSession ? "Update" : "Create"}
            error={runtimeError}
            onSubmit={handleSubmit({...props, session, setRuntimeError})}
            onClose={props.onClose}
        >
            <Field label="Title: ">{titleInput}</Field>
            <Field label="Place: ">{placeInput}</Field>
            <Field label="Start Time: ">{startTimeInput}</Field>
            <Field label="Seats: ">{seatCapacityInput}</Field>
        </FormPopup>
    )
}
