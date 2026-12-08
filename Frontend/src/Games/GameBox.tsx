import { type Game, getImgUrl } from "../Types/Game"
import styles from "../CSS/GameBox.module.css"

function SVG() {
    return (
        <svg xmlns={"http://www.w3.org/2000/svg"}
            fill={"#FFFFFF"}
            width={"1em"}
            height={"1em"}
            viewBox={"0 0 32 32"}
            aria-hidden={true}
            focusable={false}>
            <path d={"M16 15.503A5.041 5.041 0 1 0 16 5.42a5.041 5.041 0 0 0 0 10.083zm0 2.215c-6.703 0-11 3.699-11 5.5v3.363h22v-3.363c0-2.178-4.068-5.5-11-5.5z"} />
        </svg>
    );
}

export default function GameBox(props: {game: Game}) {
    return (
        <div className={styles.gameBox}>
            <h2>{props.game.name}</h2>
            <figure>
                <img src={getImgUrl(props.game)} alt={props.game.name} />
            </figure>
            <aside>
                <span>{<SVG />}{props.game.minPlayers}-{props.game.maxPlayers}</span>
                {props.game.genres.map(g => g.name).join(', ')}
            </aside>
        </div>
    )
}
