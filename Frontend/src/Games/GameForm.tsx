import type { Genre } from "../Types/Genre";
import type { GameRequest } from "../API/games";

import { useState } from "react"
import { useNavigate } from "react-router"
import useLoad from "../Hooks/useLoad";

import Field from "../FormComponents/Field"
import ErrorMessage from "../FormComponents/ErrorMessage";
import Multiselect from "../FormComponents/Multiselect";
import SubmitButton from "../FormComponents/SubmitButton";
import FieldSet from "../FormComponents/FieldSet";
import Option from "../FormComponents/Option";

import * as genreAPI from "../API/genres";
import * as gameAPI from "../API/games"

import { range } from "../Utilities/ArrayUtils";
import styles from "../CSS/GameForm.module.css"

export default function GameForm() {
    const { value: genres } = useLoad<Genre[]>(genreAPI.getAll)

    const toURL = useNavigate();

    const [game, setGame] = useState<GameRequest>({
        name: "",
        publisher: "",
        releaseYear: 1900,
        genres: [],
        minPlayers: 1,
        maxPlayers: 2,
        description: null
    })

    const [runtimeError, setRuntimeError] = useState<string | null>(null);

    const handleCheckbox = (genre: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            setGame({ ...game, genres: [...game.genres, genre] })
        }
        else {
            setGame({ ...game, genres: game.genres.filter(g => g !== genre) })
        }
    }

    function getRuntimeError(game: GameRequest) {
        if (game.minPlayers > game.maxPlayers) {
            return `Minimum player count cannot be greater than the maximum.`;
        }

        if (game.genres.length === 0) {
            return 'At least one genre should be selected.'
        }

        return null;
    }

    const postGame = (game: GameRequest) => gameAPI.addGame(game)
        .then(name => toURL(`/games/view/${name}`))
        .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to add game."));

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const runtimeError: string | null = getRuntimeError(game);
        if (runtimeError) {
            setRuntimeError(runtimeError);
            return;
        }
        postGame(game);
    };

    const titleInput = (id: string) =>
        <input
            id={id}
            name="title"
            value={game.name}
            minLength={3}
            maxLength={30}
            required
            onChange={(e) => setGame({ ...game, name: e.target.value })}
        />

    const publisherInput = (id: string) =>
        <input
            id={id}
            name="publisher"
            value={game.publisher}
            minLength={3}
            maxLength={256}
            required
            onChange={(e) => setGame({ ...game, publisher: e.target.value })}
        />

    const select = (e: React.ChangeEvent<HTMLSelectElement>) => setGame({ ...game, releaseYear: Number(e.target.value) })

    const releaseYearSelect = (id: string) =>
        <select id={id} name='releaseYear' value={game.releaseYear} onChange={select}>
            {range(1900, new Date().getFullYear()).map(year => <Option key={year} value={year}/>)}
        </select>

    const minPlayersInput = (id: string) =>
        <input
            type="number"
            id={id}
            name="minPlayers"
            value={game.minPlayers}
            min={1}
            onChange={e => setGame({ ...game, minPlayers: Number(e.target.value) })}
        />

    const maxPlayersInput = (id: string) =>
        <input
            type="number"
            id={id}
            name="maxPlayers"
            value={game.maxPlayers}
            min={2}
            onChange={e => setGame({ ...game, maxPlayers: Number(e.target.value) })}
        />

    const descriptionInput = (id: string) =>
        <textarea
            id={id}
            name="description"
            value={game.description ?? ""}
            onChange={e => setGame({ ...game, description: e.target.value })}
        />

    const genreSelect = (id: string, genre: string) =>
        <input
            type='checkbox'
            id={id}
            name={genre}
            onChange={handleCheckbox(genre)}
        />

    return (
        <form className={styles.addGame} onSubmit={handleSubmit}>
            <FieldSet legend="Add Game" style={styles.header}>
                <Field label="Title: ">{titleInput}</Field>
                <Field label="Publisher: ">{publisherInput}</Field>
                <Field label="Release Year: ">{releaseYearSelect}</Field>
                <Field label="Min. Players: ">{minPlayersInput}</Field>
                <Field label="Max. Players: ">{maxPlayersInput}</Field>
                <Field label="Description: ">{descriptionInput}</Field>
                <Multiselect legend="Genres: " options={(genres ?? []).map(g => g.name)}>{genreSelect}</Multiselect>
            </FieldSet>
            <ErrorMessage value={runtimeError} />
            <SubmitButton />
        </form>
    )
}