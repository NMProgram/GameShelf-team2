import type { Game } from "../Types/Game";
import { useParams } from "react-router";
import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import * as gamesAPI from "../API/games"
import GameGrid from "../Games/GameGrid";
import NotFound from "../Pages/NotFound";
import styles from "../CSS/GamePage.module.css"
import PopupDialog from "../Components/Popup";
import { DeleteButton } from "../Components/Buttons";
import ErrorMessage from "../FormComponents/ErrorMessage";
import NoContent from "../Pages/NoContent";
import Page from "./Page";

export default function GamePage() {
    const isCommittee: boolean = true; // placeholder until auth is implemented

    const { name } = useParams<string>();
    const [pop, setPop] = useState<boolean>(false);
    const [isDeleted, setIsDeleted] = useState<boolean>(false);
    const [runtimeError, setRuntimeError] = useState<string | null>(null);
    const {
        value: game,
        loading: loading
    } = useLoad<Game | null>(() => gamesAPI.getByName(name ?? ""), [name])

    if (isDeleted) {
        return <NoContent />
    }

    if (loading) {
        return <p>Loading Game...</p>
    }

    if (!game) {
        return <NotFound />
    }

    const handleDelete = async () => {
        try {
            await gamesAPI.deleteGame(game.name);
            setIsDeleted(true);
        }
        catch (err) {
            setRuntimeError(err instanceof Error ? err.message : "Could not delete game.")
        }
    }

    const deletePopup = (
        <PopupDialog popup={{onClose: () => setPop(false)}}>
            <h2>Delete Game</h2>
            <p>
                Are you sure you want to delete this game?<br/>
                This cannot be undone.
            </p>
            <button onClick={handleDelete} className={styles.confirmButton}>Confirm</button>
        </PopupDialog>
    )

    return (
        <Page header="Game">
            <article className={styles.gamePage}>
                <h1>{game.name}</h1>
                <GameGrid game={game} />
                {isCommittee && <DeleteButton onClick={() => setPop(true)}>Delete Game</DeleteButton>}
            </article>
            {pop && deletePopup}
            <ErrorMessage value={runtimeError}/>
        </Page>
    )
}


