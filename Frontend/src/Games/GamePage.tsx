import type { Game } from "../Types/Game";
import { useNavigate, useParams } from "react-router";
import useLoad from "../Hooks/useLoad";
import * as gamesAPI from "../API/games"
import GameGrid from "./GameGrid";
import NotFound from "../Pages/NotFound";
import styles from "../CSS/GamePage.module.css"

export default function GamePage() {
    const { name } = useParams<string>();
    const nav = useNavigate();
    const {
        value: game,
        loading: loading
    } = useLoad<Game | null>(() => gamesAPI.getByName(name ?? ""), [name])

    if (loading) {
        return <p>Loading Game...</p>
    }

    if (!game) {
        return <NotFound />
    }

    const handleDelete = async () => {
        try {
            await gamesAPI.deleteGame(game.name);
            alert("Removed game!")
            nav("/")
        }
        catch (err) {
            console.error(err);
        }
    }

    return (
        <article className={styles.gamePage}>
            <h1>{game.name}</h1>
            <GameGrid game={game} />
            <button onClick={handleDelete}>Delete me!</button>
        </article>
    )
}
