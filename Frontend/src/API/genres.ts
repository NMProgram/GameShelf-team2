import { baseUrl } from "./http";
import type { Genre } from "../Types/Genre";
import { fetchAPI } from "./fetchAPI";

export async function getAll(): Promise<Genre[]>
{
    return await fetchAPI(
        `${baseUrl}/api/genres`,
        async response => await response.json()
    );
}
