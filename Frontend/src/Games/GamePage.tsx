import { useParams } from "react-router";
import useLoad from "../Hooks/useLoad";
import * as gamesAPI from "../API/games"
import { type Game, getImgUrl } from "../Types/Game";
import NotFound from "../Pages/NotFound";
import styles from "../CSS/GamePage.module.css"

type Info = { label: string, text: string }

function InfoLabel({ label, text }: Info) {
    return (
        <div className={styles.info}>
            <h2>{label}</h2>
            <p>{text}</p>
        </div>
    )
}

export default function GamePage()
{
    const { name } = useParams<string>();
    const { 
        value: game, 
        loading: loading 
    } = useLoad<Game | null>(() => gamesAPI.getByName(name ?? ""), [name])
    
    if (loading)
    {
        return <p>Loading Game...</p>
    }

    if (!game)
    {
        return <NotFound />
    }

    return (
        <div className={styles.gameCard}>
            <figure>
                <img src={getImgUrl(game)} alt={`Image of ${game.name}`} />
            </figure>
            <div className={styles.gameInfo}>
                <InfoLabel label="Publisher" text={game.publisher} />
                <InfoLabel label="Released in" text={`${game.releaseYear}`} />
                <InfoLabel label="Players" text={`${game.minPlayers} - ${game.maxPlayers}`} />
                <InfoLabel label="Genres" text={`${game.genres.map(g => g.name).join(', ')}`} />
            </div>
        </div>
    )
}
