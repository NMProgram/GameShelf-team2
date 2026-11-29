import type { Game } from "../Types/Game";
import useLoad from "../Hooks/useLoad";
import * as gamesAPI from "../API/games"
import { useParams } from "react-router";
import GameCard from "./GameCard";

export default function GamePage()
{
    const { name } = useParams<string>();
    const { 
        value: game, 
        error: error, 
        loading: loading 
    } = useLoad<Game | null>(() => gamesAPI.getByName(name ?? ""), [name])
    
    if (loading)
    {
        return <p>Loading Game...</p>
    }

    if (!game)
    {
        return <p>{error ?? "Game not found."}</p>
    }


    return <GameCard 
        name={game.name}
        publisher={game.publisher}
        releaseYear={game.releaseYear}
        genres={game.genres}
        minPlayers={game.minPlayers}
        maxPlayers={game.maxPlayers}
        description={game.description}
        imageUrl={game.imageUrl}
    />
}