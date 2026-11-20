import type { Game } from "../Types/Game";
import useFetch from "../Hooks/useFetch";
import * as gamesAPI from "../API/games"
import { useParams } from "react-router";
import styles from "./Game.module.css"

export default function Game()
{
    const { name } = useParams<string>();
    const { 
        data: game, 
        error: error, 
        loading: loading 
    } = useFetch<Game | null>(() => gamesAPI.getByName(name ?? ""), [name])
    
    if (!game)
    {
        return <p>{error ?? "Game not found."}</p>
    }

    if (loading)
    {
        return <p>Loading Game...</p>
    }

    return (
        <article className={styles.game}>
            <h1 className={styles.name}>{game.name}</h1>
            <img src={game.imageUrl ?? ""} alt={`Image of ${game.name}`}/>
            <h2>Publisher: {game.publisher}</h2>
            <h2>Released in: {game.releaseYear}</h2>
            <h2>Players: {game.minPlayers} - {game.maxPlayers}</h2>
            <h2>Description: {game.description}</h2>
        </article>
    )
}