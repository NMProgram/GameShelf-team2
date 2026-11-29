import { baseUrl } from "./http";

export type Genre = {
    name: string
}

export async function getAll(): Promise<Genre[]>
{
    const response = await fetch(`${baseUrl}/api/genres`);
    if (!response.ok)
    {
        throw new Error(`Response failed with status ${response.status}.`)
    }
    return await response.json();
}