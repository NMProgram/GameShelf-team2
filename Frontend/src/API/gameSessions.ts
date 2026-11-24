import type { GameSession } from "../Types/GameSession";
import { baseUrl, toError} from "./http";

type GameSessionResponse = {
    id: string,
    hostID: string,
    title: string,
    startTime: string,
    place: string,
    seatCapacity: number,
    isCancelled: boolean,
}

function toGameSession(response: GameSessionResponse): GameSession
{
    return {
        id: response.id,
        hostID: response.hostID,
        title: response.title,
        startTime: response.startTime,
        place: response.place,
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