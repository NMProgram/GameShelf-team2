import { baseUrl } from "./http";
import type { Genre } from "../Types/Genre";

export async function getAll(): Promise<Genre[]>
{
    const response = await fetch(`${baseUrl}/api/genres`);
    if (!response.ok)
    {
        throw new Error(`Response failed with status ${response.status}.`)
    }
    return await response.json();
}