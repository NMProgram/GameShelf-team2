import type { Genre } from "../Types/Genre";
import type { GameRequest } from "../API/games";
import type { Property } from "../Wrappers/Field"

import { useState } from "react"
import { useNavigate } from "react-router"
import useLoad from "../Hooks/useLoad";

import Field from "../Wrappers/Field"

import * as genreAPI from "../API/genres";
import * as gameAPI from "../API/games"

export default function GameForm() {
    const { value: genres, error } = useLoad<Genre[]>(genreAPI.getAll)

    const toURL = useNavigate();

    const [game, setGame] = useState<GameRequest>({
        name: "",
        publisher: "",
        releaseYear: 1900,
        minPlayers: 1,
        maxPlayers: 2,
        description: null,
        genres: []
    });
    const [postError, setPostError] = useState<string | null>(null);

    type InputEvent = React.ChangeEvent<HTMLInputElement>;

    const handleName = (e: InputEvent) => setGame({ ...game, name: e.target.value });
    const handlePublisher = (e: InputEvent) => setGame({ ...game, publisher: e.target.value });
    const handleReleaseYear = (e: InputEvent) => setGame({ ...game, releaseYear: Number(e.target.value) });
    const handleMinPlayers = (e: InputEvent) => setGame({ ...game, minPlayers: Number(e.target.value) });
    const handleMaxPlayers = (e: InputEvent) => setGame({ ...game, maxPlayers: Number(e.target.value) });
    const handleDescription = (e: InputEvent) => setGame({ ...game, description: e.target.value });

    function handleGenres(event: InputEvent) {
        if (event.target.checked) {
            setGame({ ...game, genres: [...game.genres, event.target.value] })
        }
        else {
            setGame({ ...game, genres: game.genres.filter(name => name !== event.target.value) })
        }
    }

    function getPostError(game: GameRequest) {
        if (game.minPlayers > game.maxPlayers) {
            return `Minimum player count cannot be greater than the maximum.`;
        }
        if (game.genres.length === 0) {
            return 'At least one genre should be selected.'
        }
        return null;
    }

    const post = (game: GameRequest) => gameAPI.addGame(game)
        .then(name => toURL(`/games/view/${name}`))
        .catch(reason => setPostError(reason instanceof Error ? reason.message : "Failed to add game."));

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const err = getPostError(game);
        err ? setPostError(err) : post(game);
    };

    return (
        <form className="addGame" onSubmit={handleSubmit}>
            <fieldset>
                <legend className="header">Add Game</legend>
                <Title get={game.name} set={handleName} />
                <Publisher get={game.publisher} set={handlePublisher} />
                <ReleaseYear get={game.releaseYear} set={handleReleaseYear} />
                <Players label="Min" get={game.minPlayers} set={handleMinPlayers} min={1} />
                <Players label="Max" get={game.maxPlayers} set={handleMaxPlayers} min={2} />
                <Description get={game.description ?? ""} set={handleDescription} />
                <Genres get={(genres ?? []).map(g => g.name)} set={handleGenres} error={error} />
            </fieldset>
            {postError && <p className="error">Error: {postError}</p>}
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

function ReleaseYear(prop: {get: number, set: React.ChangeEventHandler}) {
    function range(min: number, max: number)
    {
        const arr: number[] = [];
        for (let i = min; i <= max; i++)
        {
            arr.push(i);
        }
        return arr;
    }

    return (
        <Field label="Release Year " after={(id) =>
            <select id={id} onChange={prop.set} value={prop.get}>
                {range(1900, new Date().getFullYear()).map(year => <option key={year} value={year}>{year}</option>)}
            </select>
        }/>
    )
}

function Players(prop: { label: string, min: number } & Property<number>) {
    return (
        <Field label={`${prop.label} Players `} after={(id) =>
            <input
                type="number"
                id={id}
                value={prop.get}
                onChange={prop.set}
                min={prop.min}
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

function Genres(prop: { error: string | null } & Property<string[]>) {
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
            {prop.error}
        </fieldset>
    )
}