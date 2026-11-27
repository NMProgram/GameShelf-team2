import { baseUrl, toError } from "./http";
import type { Genre } from "../Types/Genre";


type GenreResponse = {
    name: string
}

function toGenre(raw: GenreResponse): Genre
{
    return { name: raw.name }
}

export async function getAll(): Promise<Genre[]>
{
    const response = await fetch(`${baseUrl}/api/genres`);
    if (!response.ok)
    {
        throw await toError(response)
    }
    const raw: GenreResponse[] = await response.json();
    return raw.map(toGenre)
}