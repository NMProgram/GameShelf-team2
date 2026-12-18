import type { MemberResponse } from "../API/members"
import type { Game } from "./Game"

export type TradeOffer = {
    sender: MemberResponse,
    offerGame: Game,
    receiveGame: Game,
    timeOffered: string,
    isClosed: boolean
}
