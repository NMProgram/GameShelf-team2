import React, { useState } from "react"
import { useId } from "react";
import useLoad from "../Hooks/useLoad";
import * as genreAPI from "../API/genres";
import type { Genre } from "../API/genres";
import { handleNumber, handleText, handleFile } from "../Utils/stateUtils"

export default function GameForm() {
    const [title, setTitle] = useState<string | null>(null);
    const [publisher, setPublisher] = useState<string | null>(null);
    const [releaseYear, setReleaseYear] = useState<number>(0);
    const [minPlayers, setMinPlayers] = useState<number>(0);
    const [maxPlayers, setMaxPlayers] = useState<number>(0);
    const [description, setDescription] = useState<string | null>(null);
    const [image, setImage] = useState<File | null>(null);
    const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);

    const { value: genres } = useLoad<Genre[]>(genreAPI.getAll)

    function handleCheckbox(e: React.ChangeEvent<HTMLInputElement>) {
        if (e.target.checked) {
            setSelectedGenres([...selectedGenres, { name: e.target.value }])
        }
        else {
            setSelectedGenres(selectedGenres.filter(g => g.name !== e.target.value))
        }
    }

    return (
        <form className="addGame">
            <fieldset>
                <legend className="header">Add Game</legend>
                <Title get={title ?? ""} set={handleText(setTitle)} />
                <Publisher get={publisher ?? ""} set={handleText(setPublisher)} />
                <ReleaseYear get={releaseYear} set={handleNumber(setReleaseYear)} />
                <Players label="Min" get={minPlayers} set={handleNumber(setMinPlayers)} />
                <Players label="Max" get={maxPlayers} set={handleNumber(setMaxPlayers)} />
                <Description get={description ?? ""} set={handleText(setDescription)} />
                <Image get={image} set={handleFile(setImage)} />
                <Genres get={genres ?? []} set={handleCheckbox} />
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

function Field(prop: { label: string, before?: (id: string) => React.ReactNode, after?: (id: string) => React.ReactNode, cls?: string }) {
    const id = useId()
    return (
        <p className={prop.cls ?? id}>
            {prop.before && prop.before(id)}
            <label htmlFor={id}>{prop.label}</label>
            {prop.after && prop.after(id)}
        </p>
    )
}


function Title(prop: Property<string>) {
    return (
        <Field label="Title " after={(id) =>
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
        <Field label="Publisher " after={(id) =>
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
        <Field label="Release Year " after={(id) =>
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
        <Field label={`${prop.label} Players `} after={(id) =>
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
        <Field label="Description " after={(id) =>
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
        <Field label="Image " after={(id) =>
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

function Genres(prop: Property<Genre[]>) {
    return (
        <fieldset>
            <legend>Genres</legend>
            {prop.get.map(g => <Field key={g.name} label={`${g.name} `} before={(id) =>
                <input
                    id={id}
                    type="checkbox"
                    value={g.name}
                    onChange={prop.set}
                />}
            />)}
        </fieldset>
    )
}