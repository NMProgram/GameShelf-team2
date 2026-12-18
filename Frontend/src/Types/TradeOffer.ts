import type { Game } from "./Game"

export type TradeOffer = {
    offerGame: Game,
    receiveGame: Game,
    timeOffered: Date
}
