import * as GameAPI from "../API/games"
import useLoad from "../Hooks/useLoad"
import CardListing from "../Cards/CardListing";
import type { Game } from "../Types/Game";
import GameCard from "../Games/GameCard";
import CreateCard from "../Cards/CreateCard";
import Page from "../Pages/Page";
import ErrorMessage from "../FormComponents/ErrorMessage";
import GameForm from "../Games/GameForm";
import { useState } from "react";
import { GamePopup } from "../Games/GamePopup";

export default function Games() {
    const [showCreate, setShowCreate] = useState<boolean>(false);
    const [selected, setSelected] = useState<Game | null>(null);
    const [refresh, setRefresh] = useState<number>(0);

    const {
        value: games,
        loading,
        error
    } = useLoad(GameAPI.getAll, [refresh])


    if (loading) {
        return <p>Loading Games...</p>
    }

    if (error || !games) {
        return <ErrorMessage value={error} />
    }

    const toCard = (game: Game) => <GameCard key={game.id} game={game} onOpen={() => setSelected(game)} />;

    return (
        <Page header="Games">
            <CardListing fallback="No Games found." items={games ?? []} toCard={toCard}>
                <CreateCard text="New Game" buttonText="Create" onClick={() => setShowCreate(true)} />
            </CardListing>

            {selected && <GamePopup
                gameName={selected.name}
                reloadState={[refresh, () => setRefresh(c => c + 1)]}
                onDelete={() => setRefresh(c => c + 1)}
                onClose={() => setSelected(null)}
            />}

            {showCreate && <GameForm onClose={() => { setShowCreate(false); setRefresh(c => c + 1); }} />}
        </Page>
    )
}
