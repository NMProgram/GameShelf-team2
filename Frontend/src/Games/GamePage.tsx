import type { Game } from "../Types/Game";
import useLoad from "../Hooks/useLoad";
import * as gamesAPI from "../API/games"
import { useParams } from "react-router";
import GameCard from "./GameCard";
import NotFound from "../Pages/NotFound";

export default function GamePage()
{
    const { name } = useParams<string>();
    const { 
        value: game, 
        loading: loading 
    } = useLoad<Game | null>(() => gamesAPI.getByName(name ?? ""), [name])
    
    if (loading)
    {
        return <p>Loading Game...</p>
    }

    if (!game)
    {
        return <NotFound />
    }

    return <GameCard game={game} />
}
