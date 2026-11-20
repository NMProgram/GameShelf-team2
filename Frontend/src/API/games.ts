import type { Game } from "../Types/Game";

import { baseUrl, toError } from "./http";

type GameResponse = {
    name: string,
    publisher: string,
    releaseYear: number,
    minPlayers: number,
    maxPlayers: number,
    description: string,
    imageURL: string | null
}

function toGame(response: GameResponse): Game
{
    return {
        name: response.name,
        publisher: response.publisher,
        releaseYear: response.releaseYear,
        minPlayers: response.minPlayers,
        maxPlayers: response.maxPlayers,
        description: response.description,
        imageUrl: response.imageURL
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
    const response = await fetch(`${baseUrl}/api/games/${name}`);
    if (!response.ok)
    {
        throw await toError(response);
    }
    const raw: GameResponse | null = await response.json();
    return raw === null ? null : toGame(raw)
}