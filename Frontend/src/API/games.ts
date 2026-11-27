import type { Game } from "../Types/Game";

import { baseUrl, toError } from "./http";

type GameResponse = {
    name: string,
    publisher: string,
    releaseYear: number,
    genres: GenreResponse[],
    minPlayers: number,
    maxPlayers: number,
    description: string,
    imageURL: string | null
}

type GameRequest = {
    name: string,
    publisher: string,
    releaseYear: number,
    genres: string[]
    minPlayers: number,
    maxPlayers: number,
    description: string | null
    imgUrl: string | undefined
}

type GenreResponse = {
    name: string
}

function toGame(response: GameResponse): Game
{
    return {
        name: response.name,
        publisher: response.publisher,
        releaseYear: response.releaseYear,
        genres: response.genres,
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

export async function addGame(game: GameRequest): Promise<Game>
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
    const raw: GameResponse = await response.json();
    return toGame(raw)
}