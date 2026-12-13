import type { Genre } from "./Genre"

export const getImgUrl = (game: Game) => `https://picsum.photos/seed/${encodeURIComponent(game.name)}/1920/1080`

export type Game = {
    id: string,
    name: string,
    publisher: string,
    releaseYear: number,
    genres: Genre[],
    minPlayers: number,
    maxPlayers: number,
    description: string | undefined
}

