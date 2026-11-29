import { useState } from "react"
import type { Dispatch, SetStateAction } from "react";

export default function GameForm() {
    const [title, setTitle] = useState<string>("");
    const [publisher, setPublisher] = useState<string>("");

    return (
        <form className="addGame">
            <fieldset>
                <legend className="header">Add Game</legend>
                <TextField label="Title " property={{get: () => title, set: setTitle}} />
                <TextField label="Publisher " property={{get: () => publisher, set: setPublisher}} />
            </fieldset>
            <button type='submit' className="submit">Submit</button>
        </form>
    )
}

type Property<T> = {
    get: () => T;
    set: Dispatch<SetStateAction<T>>
}

function TextField(prop: {label: string, property: Property<string>})
{
    return (
        <>
            <label htmlFor={prop.label.trim()}>{prop.label}</label>
            <input
                type="text"
                id={prop.label.trim()}
                name={prop.label.trim()}
                value={prop.property.get()}
                onChange={(e) => prop.property.set(e.target.value)}
            />
        </>
    )
}
