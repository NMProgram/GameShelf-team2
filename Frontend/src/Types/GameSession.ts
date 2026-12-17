import type { Game } from "./Game"
import type { MemberResponse } from "../API/members"

export type GameSession = {
    id: string
    host: MemberResponse
    title: string
    startTime: string
    place: string
    confirmedSeats: number
    waitingSeats: number
    seatCapacity: number
    isCancelled: boolean
}

export type Signup = {
    member: MemberResponse
    signedUpAt: string
    broughtGame: Game | null
}

export type GameSessionDetail = GameSession & {
    confirmed: Signup[]
    waitingList: Signup[]
}