import type { Game } from "../Types/Game";
import type { NumRange } from "../Types/NumRange";

import { baseUrl, toError } from "./http";

type GameResponse = {
    name: string,
    publisher: string,
    releaseYear: number,
    range: NumRange,
    description: string,
    image: Blob
}

function toGame(response: GameResponse): Game
{
    return {
        name: response.name,
        publisher: response.publisher,
        releaseYear: response.releaseYear,
        range: response.range,
        description: response.description,
        image: response.image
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