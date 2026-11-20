import type { Game } from "../Types/Game";

export default function Game(prop: Game)
{
    return (
        <article>
            <h1>{prop.name}</h1>
            <h2>Publisher: {prop.publisher}</h2>
            <h2>Released in: {prop.releaseYear}</h2>
            <h2>Players: {prop.range.min} - {prop.range.max}</h2>
            <h2>Description: {prop.description}</h2>
            <img src={URL.createObjectURL(prop.image)}/>
        </article>
    )
}