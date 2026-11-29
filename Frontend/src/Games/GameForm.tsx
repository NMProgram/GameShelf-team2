import type { Genre } from "../Types/Genre";
import type { Property, LabelledProperty } from "../Wrappers/Field"

import { useState } from "react"
import useLoad from "../Hooks/useLoad";

import Field from "../Wrappers/Field"

import * as genreAPI from "../API/genres";

import { handleNumber, handleText, handleFile, handleCheckbox } from "../Utils/stateUtils"

export default function GameForm() {
    const [title, setTitle] = useState<string | null>(null);
    const [publisher, setPublisher] = useState<string | null>(null);
    const [releaseYear, setReleaseYear] = useState<number>(0);
    const [minPlayers, setMinPlayers] = useState<number>(0);
    const [maxPlayers, setMaxPlayers] = useState<number>(0);
    const [description, setDescription] = useState<string | null>(null);
    const [image, setImage] = useState<File | null>(null);
    const [genreNames, setGenreNames] = useState<string[]>([]);

    const [rangeErr, setRangeErr] = useState<string | null>(null);

    const { value: genres } = useLoad<Genre[]>(genreAPI.getAll)

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>)
    {
        event.preventDefault();
        if (minPlayers > maxPlayers) {
            setRangeErr("Minimum player count cannot be greater than the maximum.");
            return;
        }
        setRangeErr(null);
    }

    return (
        <form className="addGame" onSubmit={handleSubmit}>
            <fieldset>
                <legend className="header">Add Game</legend>
                <Title get={title ?? ""} set={handleText(setTitle)} />
                <Publisher get={publisher ?? ""} set={handleText(setPublisher)} />
                <ReleaseYear get={releaseYear} set={handleNumber(setReleaseYear)} />
                <Players label="Min" get={minPlayers} set={handleNumber(setMinPlayers)} />
                <Players label="Max" get={maxPlayers} set={handleNumber(setMaxPlayers)} />
                <Description get={description ?? ""} set={handleText(setDescription)} />
                <Image get={image} set={handleFile(setImage)} />
                <Genres get={(genres ?? []).map(g => g.name)} set={handleCheckbox(genreNames, setGenreNames)} />
            </fieldset>
            {rangeErr && <p className="error">Error: {rangeErr}</p>}
            <button type='submit' className="submit">Submit</button>
        </form>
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
                minLength={3}
                maxLength={30}
                required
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
                minLength={3}
                maxLength={256}
                required
            />}
        />
    )
}

function ReleaseYear(prop: Property<number>) {
    return (
        <Field label="Release Year " after={(id) =>
            <span>
                <input
                    type="range"
                    id={id}
                    value={prop.get}
                    onChange={prop.set}
                    min={1900}
                    max={new Date().getFullYear()}
                />
                <output>{prop.get}</output>
            </span>}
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
                min={1}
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
                maxLength={1000}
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

function Genres(prop: Property<string[]>) {
    return (
        <fieldset>
            <legend>Genres</legend>
            {prop.get.map(name => <Field key={name} label={name + ' '} before={(id) =>
                <input
                    id={id}
                    type="checkbox"
                    value={name}
                    onChange={prop.set}
                />}
            />)}
        </fieldset>
    )
}