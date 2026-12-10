import styles from "../CSS/GameListing.module.css"
import * as GameAPI from "../API/games"
import useLoad from "../Hooks/useLoad"
import NotFound from "../Pages/NotFound";
import NavButton from "./NavButton";
import GameBox, { SymbolBox } from "./GameBox";

export default function GameListing() {
    const {
        value: games,
        loading
    } = useLoad(GameAPI.getAll, [])


    if (loading) {
        return <p>Loading Games...</p>
    }

    if (!games) {
        return <NotFound />
    }

    return (
        <div className={styles.gameListing}>
            <NavButton to="/games/new">
                <SymbolBox symbol="+" />
            </NavButton>

            <NavButton to="/games/remove">
                <SymbolBox symbol="-" />
            </NavButton>

            {games.map(g => (
                <NavButton to={`/games/view/${g.name}`}>
                    <GameBox key={g.name} game={g} />
                </NavButton>
            ))}
        </div>
    )
}
