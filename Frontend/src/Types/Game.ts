import type { NumRange } from "./NumRange"

export type Game = {
    name: string,
    publisher: string,
    releaseYear: number,
    range: NumRange,
    description: string
    image: Blob
}