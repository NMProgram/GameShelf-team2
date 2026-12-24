import { fetchAPI } from "./fetchAPI";
import type { Game } from "../Types/Game";

import { baseUrl } from "./http";

type GameResponse = {
    id: string,
    name: string,
    publisher: string,
    releaseYear: number,
    genres: GenreResponse[],
    minPlayers: number,
    maxPlayers: number,
    description: string,
}

export type GameRequest = {
    name: string,
    publisher: string,
    releaseYear: number,
    genres: string[]
    minPlayers: number,
    maxPlayers: number,
    description: string | null
}

type GenreResponse = {
    name: string
}

function toGame(response: GameResponse): Game
{
    return {
        id: response.id,
        name: response.name,
        publisher: response.publisher,
        releaseYear: response.releaseYear,
        genres: response.genres,
        minPlayers: response.minPlayers,
        maxPlayers: response.maxPlayers,
        description: response.description,
    }
}

export async function getAll(): Promise<Game[]>
{
    return await fetchAPI(`${baseUrl}/api/games`, async response => {
        const raw: GameResponse[] = await response.json();
        return raw.map(toGame)
    });
}

export async function getByName(name: string): Promise<Game | null>
{
    return await fetchAPI(`${baseUrl}/api/games/${encodeURIComponent(name)}`, async response => {
        const raw: GameResponse | null = await response.json();
        return raw && toGame(raw);
    })
}

export async function addGame(game: GameRequest): Promise<string>
{
    const options: RequestInit = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(game)
    }

    return await fetchAPI(
        `${baseUrl}/api/games`, 
        async response => await response.text(), 
        options
    );
}

export async function deleteGame(name: string): Promise<void>
{
    await fetchAPI(
        `${baseUrl}/api/games/${encodeURIComponent(name)}`,
        async response => response,
        {
            method: "DELETE"
        }
    );
}

export async function updateGame(game: GameRequest): Promise<Game> {

    const options: RequestInit = {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(game)
    }

    return await fetchAPI(
        `${baseUrl}/api/games/${encodeURIComponent(game.name)}`,
        async response => {
            const raw: GameResponse = await response.json();
            return toGame(raw);
        },
        options
    )
}
