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

export default function Games() {
    const [showCreate, setShowCreate] = useState<boolean>(false);

    const {
        value: games,
        loading,
        error
    } = useLoad(GameAPI.getAll, [showCreate])


    if (loading) {
        return <p>Loading Games...</p>
    }

    if (error || !games) {
        return <ErrorMessage value={error} />
    }

    const toCard = (game: Game) => <GameCard key={game.id} game={game} />;

    return (
        <Page header="Games">
            <CardListing fallback="No Games found." items={games ?? []} toCard={toCard}>
                <CreateCard text="New Game" buttonText="Create" onClick={() => setShowCreate(true)} />
            </CardListing>

            {showCreate && <GameForm onClose={() => setShowCreate(false)} />}
        </Page>
    )
}
