export type GameSession = {
    id: string
    hostID: string
    title: string
    startTime: string
    place: string
    confirmedSeats: number
    waitingSeats: number
    seatCapacity: number
    isCancelled: boolean
}

export type Signup = {
    memberID: string
    signedUpAt: string
    broughtGame: string | null
}

export type GameSessionDetail = GameSession & {
    confirmed: Signup[]
    waitingList: Signup[]
}