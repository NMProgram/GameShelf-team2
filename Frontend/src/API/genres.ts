import { baseUrl } from "./http";
import type { Genre } from "../Types/Genre";
import { useAPI } from "../Hooks/useAPI";

export async function getAll(): Promise<Genre[]>
{
    return await useAPI(
        `${baseUrl}/api/genres`,
        async response => await response.json()
    );
}
