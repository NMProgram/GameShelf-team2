import { type Game, getImgUrl } from "../Types/Game"
import GridSection from "./GridSection"
import styles from "../CSS/GameGrid.module.css"

export default function GameGrid(props: { game: Game }) {
    return (
        <div className={styles.gameGrid}>
            <figure>
                <img src={getImgUrl(props.game)} alt={props.game.name} />
            </figure>
            <div>
                <GridSection heading="Publisher" content={props.game.publisher} />
                <GridSection heading="Released in" content={`${props.game.releaseYear}`} />
                <GridSection heading="Players" content={`${props.game.minPlayers} - ${props.game.maxPlayers}`} />
                <GridSection heading="Genres" content={`${props.game.genres.map(g => g.name).join(', ')}`} />
            </div>
        </div>
    )
}
