import React, { useState, type SetStateAction } from "react"
import { useId } from "react";

export default function GameForm() {
    const [title, setTitle] = useState<string | null>(null);
    const [publisher, setPublisher] = useState<string | null>(null);
    const [releaseYear, setReleaseYear] = useState<number>(0);
    const [minPlayers, setMinPlayers] = useState<number>(0);
    const [maxPlayers, setMaxPlayers] = useState<number>(0);
    const [description, setDescription] = useState<string | null>(null);
    const [image, setImage] = useState<File | null>(null);

    function toNumber(setter: React.Dispatch<SetStateAction<number>>) {
        return toText(e => setter(Number(e)));
    }

    function toText(setter: React.Dispatch<SetStateAction<string | null>>) {
        return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setter(e.target.value);
    }

    return (
        <form className="addGame">
            <fieldset>
                <legend className="header">Add Game</legend>
                <Title get={title ?? ""} set={toText(setTitle)} />
                <Publisher get={publisher ?? ""} set={toText(setPublisher)} />
                <ReleaseYear get={releaseYear} set={toNumber(setReleaseYear)} />
                <Players label="Min" get={minPlayers} set={toNumber(setMinPlayers)} />
                <Players label="Max" get={maxPlayers} set={toNumber(setMaxPlayers)} />
                <Description get={description ?? ""} set={toText(setDescription)} />
                <Image get={image} set={e => setImage(e.target.files ? e.target.files[0] : null)} />
            </fieldset>
            <button type='submit' className="submit">Submit</button>
        </form>
    )
}

type Property<T> = {
    get: T;
    set: React.ChangeEventHandler<HTMLInputElement & HTMLTextAreaElement>
}

type LabelledProperty<T> = { label: string } & Property<T>

function Field(prop: { label: string, child: (id: string) => React.ReactNode, cls?: string }) {
    const id = useId()
    return (
        <p className={prop.cls ?? id}>
            <label htmlFor={id}>{prop.label}</label>
            {prop.child(id)}
        </p>
    )
}


function Title(prop: Property<string>) {
    return (
        <Field label="Title " child={(id) =>
            <input
                type="text"
                id={id}
                value={prop.get}
                onChange={prop.set}
            />}
        />
    )
}

function Publisher(prop: Property<string>) {
    return (
        <Field label="Publisher " child={(id) =>
            <input
                type="text"
                id={id}
                value={prop.get}
                onChange={prop.set}
            />}
        />
    )
}

function ReleaseYear(prop: Property<number>) {
    return (
        <Field label="Release Year " child={(id) =>
            <input
                type="range"
                id={id}
                value={prop.get}
                onChange={prop.set}
            />}
        />
    )
}

function Players(prop: LabelledProperty<number>) {
    return (
        <Field label={`${prop.label} Players `} child={(id) =>
            <input
                type="number"
                id={id}
                value={prop.get}
                onChange={prop.set}
            />}
        />
    )
}

function Description(prop: Property<string>) {
    return (
        <Field label="Description " child={(id) =>
            <textarea
                id={id}
                value={prop.get}
                onChange={prop.set}
            />}
        />
    )
}

function Image(prop: Property<File | null>) {
    return (
        <Field label="Image " child={(id) =>
            <span>
                <input
                    type="file"
                    id={id}
                    onChange={prop.set}
                    accept="image/*"
                />
                <img src={prop.get ? URL.createObjectURL(prop.get) : undefined} width={150} height={100} />
            </span>
        }
        />
    )
}