import { useState } from "react"
import type { Dispatch, SetStateAction } from "react";

export default function GameForm() {
    const [title, setTitle] = useState<string>("");

    return (
        <form className="addGame">
            <fieldset>
                <legend className="header">Add Game</legend>
                <Title get={() => title} set={setTitle} />
            </fieldset>
            <button type='submit' className="submit">Submit</button>
        </form>
    )
}

type Property<T> = {
    get: () => T;
    set: Dispatch<SetStateAction<T>>
}

function Title(prop: Property<string>) {
    return (
        <>
            <label htmlFor="title">Title </label>
            <input
                type="text"
                id="title"
                name="title"
                value={prop.get()}
                onChange={(e) => prop.set(e.target.value)}
            />
        </>
    )
}