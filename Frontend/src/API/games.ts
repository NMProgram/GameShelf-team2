import type { Game } from "../Types/Game";

import { baseUrl, toError } from "./http";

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
    const response = await fetch(`${baseUrl}/api/games`);
    if (!response.ok)
    {
        throw await toError(response);
    }
    const raw: GameResponse[] = await response.json();
    return raw.map(toGame);
}

export async function getByName(name: string): Promise<Game | null>
{
    const response = await fetch(`${baseUrl}/api/games/${encodeURIComponent(name)}`);
    if (!response.ok)
    {
        throw await toError(response);
    }
    const raw: GameResponse | null = await response.json();
    return raw && toGame(raw)
}

export async function addGame(game: GameRequest): Promise<string>
{
    const response = await fetch(`${baseUrl}/api/games`, {
        "method": "POST", 
        headers: { "Content-Type": "application/json"}, 
        "body": JSON.stringify(game)
    });
    if (!response.ok)
    {
        throw await toError(response)
    }
    return await response.text();
}

export async function deleteGame(name: string): Promise<void>
{
    const response = await fetch(`${baseUrl}/api/games/${encodeURIComponent(name)}`, {
        method: "DELETE"
    });
    if (!response.ok)
    {
        throw await toError(response);
    }
}
