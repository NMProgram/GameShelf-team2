import type { Genre } from "../Types/Genre";
import type { GameRequest } from "../API/games";

import React, { useState } from "react"
import useLoad from "../Hooks/useLoad";

import Field, { InputField, SelectField, type HTMLValidationProps, type InputProps } from "../FormComponents/Field"

import * as genreAPI from "../API/genres";
import * as gameAPI from "../API/games"

import { range } from "../Utilities/ArrayUtils";
import FormPopup from "../Components/FormPopup";
import { useAuth } from "../Hooks/useAuth";

export default function GameForm(props: { onClose: () => void }) {
    const { user } = useAuth();
    const { value: genres } = useLoad<Genre[]>(genreAPI.getAll);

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

    function getRuntimeError(game: GameRequest) {
        if (!user) {
            return "You must be logged in to create a game!"
        }

        if (game.minPlayers > game.maxPlayers) {
            return `Minimum player count cannot be greater than the maximum.`;
        }

        if (game.genres.length === 0) {
            return 'At least one genre should be selected.'
        }

        return null;
    }

    const postGame = (game: GameRequest) => gameAPI.addGame(game)
        .then(props.onClose)
        .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to add game."));

    function handleSubmit() {
        const runtimeError: string | null = getRuntimeError(game);
        if (runtimeError) {
            setRuntimeError(runtimeError);
            return;
        }
        postGame(game);
    };

    const titleInput: InputProps = { type: 'text', get: () => game.name };
    const titleValidation: HTMLValidationProps = { required: true, minLength: 3, maxLength: 30 }

    const publisherInput: InputProps = { type: 'text', get: () => game.publisher };
    const publisherValidation: HTMLValidationProps = { required: true, minLength: 3, maxLength: 256 };

    const releaseYearSelect = (
        <SelectField label="Release Year: " get={() => game.releaseYear} set={setGame}>
            {range(1900, new Date().getFullYear()).map(year => <option key={year} value={year}>{year}</option>)}
        </SelectField>
    );

    const minPlayersInput: InputProps = { type: 'number', get: () => game.minPlayers }
    const minPlayersValidation: HTMLValidationProps = { min: 1 }

    const maxPlayersInput: InputProps = { type: 'number', get: () => game.maxPlayers }
    const maxPlayersValidation: HTMLValidationProps = { min: 2 }

    const descriptionInput: InputProps = { type: 'text', get: () => game.description };

    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>) => {
        const name: string = e.target.value;
        const found: boolean = game.genres.some(n => n == name);
        if (found) {
            setGame({ ...game, genres: game.genres.filter(n => n !== name) })
        }
        else {
            setGame({ ...game, genres: [...game.genres, name] });
        }
    }

    const genreSelect = (
        <Field label={`Genres: ${game.genres.join(', ')}`}>
            {(id: string) => (
                <select id={id} value="" onChange={handleSelect}>
                    <option value="">--Select--</option>
                    {(genres ?? []).map(g => <option key={g.name} value={g.name}>{g.name}</option>)}
                </select>
            )}
        </Field>
    )

    return (
        <FormPopup
            title="Create Game"
            buttonText="Create"
            error={runtimeError}
            onSubmit={handleSubmit}
            onClose={props.onClose}
        >
            <InputField setter={setGame} input={titleInput} validation={titleValidation}>Title: </InputField>
            <InputField setter={setGame} input={publisherInput} validation={publisherValidation}>Publisher: </InputField>
            {releaseYearSelect}
            <InputField setter={setGame} input={minPlayersInput} validation={minPlayersValidation}>Min. Players: </InputField>
            <InputField setter={setGame} input={maxPlayersInput} validation={maxPlayersValidation}>Max. Players: </InputField>
            <InputField setter={setGame} input={descriptionInput}>Description: </InputField>
            {genreSelect}
        </FormPopup>
    )
}
