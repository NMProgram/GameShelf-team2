import { useState } from "react";

import type { UpdateSessionRequest } from "../API/gameSessions";
import type { GameSession } from "../Types/GameSession";

import handleSubmit from "../Handlers/sessions"

import FormPopup from "../Components/FormPopup";

import { InputField, type InputProps, type HTMLValidationProps } from "../FormComponents/Field";
import { useAuth } from "../Hooks/useAuth";

export function SessionFormPopup(props: { onClose: () => void, onSaved: () => void, existingSession?: GameSession }) {
    const { user } = useAuth(); 
    const [runtimeError, setRuntimeError] = useState<string | null>(null);
    const [session, setSession] = useState<UpdateSessionRequest>({
        title: props.existingSession?.title ?? "",
        startTime: props.existingSession?.startTime.slice(0, 16) ?? "",
        place: props.existingSession?.place ?? "",
        seatCapacity: props.existingSession?.seatCapacity ?? 2,
    })

    const titleInput: InputProps = { type: 'text', get: () => session.title };
    const titleValidation: HTMLValidationProps = { required: true }

    const placeInput: InputProps = { type: 'text', get: () => session.place }
    const placeValidation: HTMLValidationProps = { required: true }

    const startTimeInput: InputProps = { type: 'datetime-local', get: () => session.startTime }
    const startTimeValidation: HTMLValidationProps = { required: true }

    const seatCapacityInput: InputProps = { type: 'number', get: () => session.seatCapacity }
    const seatCapacityValidation: HTMLValidationProps = { required: true, min: 2 }

    return (
        <FormPopup
            title={props.existingSession ? "Edit Session" : "Create Session"}
            buttonText={props.existingSession ? "Update" : "Create"}
            error={runtimeError}
            onSubmit={handleSubmit({ ...props, session, setRuntimeError, user: user })}
            onClose={props.onClose}
        >
            <InputField setter={setSession} input={titleInput} validation={titleValidation}>Title: </InputField>
            <InputField setter={setSession} input={placeInput} validation={placeValidation}>Place: </InputField>
            <InputField setter={setSession} input={startTimeInput} validation={startTimeValidation}>Start Time: </InputField>
            <InputField setter={setSession} input={seatCapacityInput} validation={seatCapacityValidation}>Seats: </InputField>
        </FormPopup>
    )
}
