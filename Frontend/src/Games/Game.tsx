import type { Game } from "../Types/Game";
import useFetch from "../Hooks/useFetch";
import * as gamesAPI from "../API/games"
import { useParams } from "react-router";
import styles from "./Game.module.css"

type Info = {label: string, text: string }

function InfoLabel({ label, text }: Info)
{
    return (
        <div className={styles.info}>
            <h2>{label}</h2>
            <p>{text}</p>
        </div>
    )
}

export default function Game()
{
    const { name } = useParams<string>();
    const { 
        data: game, 
        error: error, 
        loading: loading 
    } = useFetch<Game | null>(() => gamesAPI.getByName(name ?? ""), [name])
    
    if (loading)
    {
        return <p>Loading Game...</p>
    }

    if (!game)
    {
        return <p>{error ?? "Game not found."}</p>
    }


    return (
        <article className={styles.game}>
            <header>
                <h1>{game.name}</h1>
            </header>
            <div className={styles.gameCard}>
                <figure>
                    <img src={game.imageUrl ?? undefined} alt={`Image of ${game.name}`}/>
                </figure>
                <div className={styles.gameInfo}>
                    <InfoLabel label="Publisher" text={game.publisher}/>
                    <InfoLabel label="Released in" text={`${game.releaseYear}`}/>
                    <InfoLabel label="Players" text={`${game.minPlayers} - ${game.maxPlayers}`}/>
                    <InfoLabel label="Genres" text={`${game.genres.map(g => g.name).join(', ')}`}/>
                </div>
            </div>
            <aside>
                <h2>Description</h2>
                <p>{game.description}</p>
            </aside>
        </article>
    )
}