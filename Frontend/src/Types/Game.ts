import type { Genre } from "./Genre"

export type Game = {
    name: string,
    publisher: string,
    releaseYear: number,
    genres: Genre[],
    minPlayers: number,
    maxPlayers: number,
    description: string
    imageUrl: string | null
}

