import { getImgUrl, type Game } from "../Types/Game";
import styles from "../CSS/Game.module.css"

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

export default function GameCard(props: {game: Game})
{
    return (
        <article className={styles.game}>
            <header>
                <h1>{props.game.name}</h1>
            </header>
            <div className={styles.gameCard}>
                <figure>
                    <img src={getImgUrl(props.game)} alt={`Image of ${props.game.name}`}/>
                </figure>
                <div className={styles.gameInfo}>
                    <InfoLabel label="Publisher" text={props.game.publisher}/>
                    <InfoLabel label="Released in" text={`${props.game.releaseYear}`}/>
                    <InfoLabel label="Players" text={`${props.game.minPlayers} - ${props.game.maxPlayers}`}/>
                    <InfoLabel label="Genres" text={`${props.game.genres.map(g => g.name).join(', ')}`}/>
                </div>
            </div>
            <aside>
                <h2>Description</h2>
                <p>{props.game.description}</p>
            </aside>
        </article>
    )
}
