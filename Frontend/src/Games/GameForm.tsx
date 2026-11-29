import { useState } from "react"
import type { ChangeEventHandler, HTMLInputTypeAttribute } from "react";

export default function GameForm() {
    const [title, setTitle] = useState<string>("");
    const [publisher, setPublisher] = useState<string>("");
    const [releaseYear, setReleaseYear] = useState<number>(0);
    const [minPlayers, setMinPlayers] = useState<number>(0);
    const [maxPlayers, setMaxPlayers] = useState<number>(0);
    const [description, setDescription] = useState<string | null>(null);

    return (
        <form className="addGame">
            <fieldset>
                <legend className="header">Add Game</legend>
                <Field type="text" label="Title " get={() => title} set={(e) => setTitle(e.target.value)} />
                <Field type="text" label="Publisher " get={() => publisher} set={(e) => setPublisher(e.target.value)} />
                <Field type="range" label="Release Year " get={() => releaseYear} set={(e) => setReleaseYear(Number(e.target.value))} />
                <Field type="number" label="Minimum Players " get={() => minPlayers} set={(e) => setMinPlayers(Number(e.target.value))} />
                <Field type="number" label="Maximum Players " get={() => maxPlayers} set={(e) => setMaxPlayers(Number(e.target.value))} />
                <Field type="text" label="Description " get={() => description ?? ""} set={(e) => setDescription(e.target.value)} />
            </fieldset>
            <button type='submit' className="submit">Submit</button>
        </form>
    )
}

function Field<T>(prop: {label: string, get: () => T, set: ChangeEventHandler<HTMLInputElement>, type: HTMLInputTypeAttribute})
{
    return (
        <>
            <label htmlFor={prop.label.trim()}>{prop.label}</label>
            <input
                type={prop.type}
                id={prop.label.trim()}
                name={prop.label.trim()}
                value={`${prop.get()}`}
                onChange={prop.set}
            />
        </>
    )
}
