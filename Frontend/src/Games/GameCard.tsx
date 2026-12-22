import { type Game, getImgUrl } from "../Types/Game"
import styles from "../CSS/GameBox.module.css"
import Card from "../Cards/Card";
import CardBody from "../Cards/CardBody";
import { CardFooter } from "../Components/Footers";
import { CardHeader } from "../Components/Headers"

function PlayerIcon() {
    return (
        <svg id={styles.playerIcon} viewBox={"0 0 32 32"} aria-hidden={true} focusable={false}>
            <path d="M16 15.503A5.041 5.041 0 1 0 16 5.42a5.041 5.041 0 0 0 0 10.083zm0 2.215c-6.703 0-11 3.699-11 5.5v3.363h22v-3.363c0-2.178-4.068-5.5-11-5.5z" />
        </svg>
    );
}

export default function GameCard(props: {game: Game}) {
    const players: string = `${props.game.minPlayers}-${props.game.maxPlayers}`;

    return (
        <Card onOpen={() => {}}>
            <CardHeader title={props.game.name}><PlayerIcon />{players}</CardHeader>
            <CardBody>
                <figure>
                    <img src={getImgUrl(props.game)} alt={props.game.name} />
                </figure>
            </CardBody>
            <CardFooter>{props.game.genres.map(g => g.name).join(', ')}</CardFooter>
        </Card>
    )
}
