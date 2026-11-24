import type { Game } from "../Types/Game"
import styles from "./GameListing.module.css"
import * as GameAPI from "../API/games"
import useFetch from "../Hooks/useFetch"
import { useNavigate } from "react-router";

function SVG()
{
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

function GameBox(game: Game) {
    const navigate = useNavigate()
    return (
        <button onClick={() => navigate(`/games/${game.name}`)} className={styles.gameButton}>
            <div className={styles.gameBox}>
                <h2>{game.name}</h2>
                <figure>
                    <img src={game.imageUrl ?? undefined} alt={game.name} />
                </figure>
                <aside>
                    <span className={styles.players}>{<SVG />}{game.minPlayers}-{game.maxPlayers}</span>
                    <div className={styles.genres}>
                        {game.genres.map(g => g.name).join(', ')}
                    </div>
                </aside>
            </div>
        </button>
    )
}

export default function GameListing() {
    const {
        data: games,
        error,
        loading
    } = useFetch(GameAPI.getAll, [])


    if (loading) {
        return <p>Loading Games...</p>
    }

    if (!games) {
        return <p>{error}</p>
    }

    return (
        <div className={styles.gamesContainer}>
            {games.map(g => (
                <GameBox
                key={g.name}
                name={g.name}
                publisher={g.publisher}
                releaseYear={g.releaseYear}
                genres={g.genres}
                minPlayers={g.minPlayers}
                maxPlayers={g.maxPlayers}
                description={g.description}
                imageUrl={g.imageUrl}/>
            ))}
        </div>
    )
}