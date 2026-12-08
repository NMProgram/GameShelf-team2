    import type { GameSession, GameSessionDetail } from "../Types/GameSession";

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
        broughtGameID: string | null,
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

    export async function getAll(): Promise<GameSession[]>
    {
        const response = await fetch(`${baseUrl}/api/gameSessions`);
        if (!response.ok)
        {
            throw await toError(response);
        }
        const raw: GameSessionResponse[] = await response.json();
        return raw.map(toGameSession);
    }

    export async function getById(id: string): Promise<GameSessionDetail>
    {
        const response = await fetch(`${baseUrl}/api/gameSessions/${id}`);
        if (!response.ok)
        {
            throw await toError(response);
        }
        return await response.json() as GameSessionDetail;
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
        return result.status
    }