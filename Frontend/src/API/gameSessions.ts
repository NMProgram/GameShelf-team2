import type { GameSession, GameSessionDetail } from "../Types/GameSession";
import type { Game } from "../Types/Game";

import { baseUrl } from "./http";
import { fetchAPI } from "./fetchAPI";

type GameSessionResponse = {
    id: string,
    hostID: string,
    title: string,
    startTime: string,
    place: string,
    confirmedSeats: number,
    waitingSeats: number,
    seatCapacity: number,
    isCancelled: boolean,
}

type SignupRequest = {
    memberID: string,
    broughtGame: Game | null,
}

export type CreateSessionRequest = {
    hostID: string,
    title: string,
    startTime: string,
    place: string,
    seatCapacity: number,
}

type SignupStatus = "Confirmed" | "WaitingList"

function toGameSession(response: GameSessionResponse): GameSession
{
    return {
        id: response.id,
        hostID: response.hostID,
        title: response.title,
        startTime: response.startTime,
        place: response.place,
        confirmedSeats: response.confirmedSeats,
        waitingSeats: response.waitingSeats,
        seatCapacity: response.seatCapacity,
        isCancelled: response.isCancelled
    }
}

export async function create(session: CreateSessionRequest): Promise<GameSession>
{
    return await fetchAPI(
        `${baseUrl}/api/gameSessions`, 
        async response => toGameSession(await response.json()), 
        {
            method: "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify(session)
        }
    )
}

export async function getAll(): Promise<GameSession[]>
{
    return await fetchAPI(
        `${baseUrl}/api/gameSessions`, 
        async response => (await response.json()).map(toGameSession)
    )
}

export async function getById(id: string): Promise<GameSessionDetail>
{
    return await fetchAPI(
        `${baseUrl}/api/gameSessions/${id}`,
        async response => await response.json()
    );
}

export async function signUp(sessionId: string, signup: SignupRequest): Promise<SignupStatus>
{
    return await fetchAPI(
        `${baseUrl}/api/gameSessions/${sessionId}/signups`,
        async response => (await response.json()).status,
        {
            method: "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify(signup)
        }
    );
}
