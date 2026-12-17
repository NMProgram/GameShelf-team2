import type { GameSession, GameSessionDetail } from "../Types/GameSession";
import type { Game } from "../Types/Game";

import { baseUrl, toError} from "./http";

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
    const response = await fetch(`${baseUrl}/api/gameSessions`, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(session)
    });
    if (!response.ok)
    {
        throw await toError(response);
    }
    const result: GameSessionResponse = await response.json();
    return toGameSession(result);
}

export async function deleteSession(sessionId: string): Promise<void> {
    const response = await fetch(`${baseUrl}/api/gameSessions/${sessionId}`, {
        method: "DELETE"
    });
    if (!response.ok)
    {
        throw await toError(response);
    }
}

export async function updateSession(session: CreateSessionRequest): Promise<GameSession>
{
    const response = await fetch(`${baseUrl}/api/gameSessions`, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(session)
    });
    if (!response.ok)
    {
        throw await toError(response);
    }
    const result: GameSessionResponse = await response.json();
    return toGameSession(result);
}

export async function getAll(): Promise<GameSession[]>
{
    const response = await fetch(`${baseUrl}/api/gameSessions`);
    if (!response.ok)
    {
        throw await toError(response);
    }
    const result: GameSessionResponse[] = await response.json();
    return result.map(toGameSession);
}

export async function getById(id: string): Promise<GameSessionDetail>
{
    const response = await fetch(`${baseUrl}/api/gameSessions/${id}`);
    if (!response.ok)
    {
        throw await toError(response);
    }
    const result: GameSessionDetail = await response.json();
    return result;
}

export async function signUp(sessionId: string, signup: SignupRequest): Promise<SignupStatus>
{
    const response = await fetch(`${baseUrl}/api/gameSessions/${sessionId}/signups`, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(signup)
    });
    if (!response.ok)
    {
        throw await toError(response);
    }
    const result: {status: SignupStatus} = await response.json();
    return result.status;
}

export async function removeSignup(sessionId: string, memberId: string): Promise<void> {
    const response = await fetch(`${baseUrl}/api/gameSessions/${sessionId}/signups/${memberId}`, {
        method: "DELETE"
    });
    if (!response.ok)
    {
        throw await toError(response);
    }
}
