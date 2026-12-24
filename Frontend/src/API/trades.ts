import type { TradeOffer } from "../Types/TradeOffer";
import { fetchAPI } from "./fetchAPI";
import { baseUrl } from "./http";

export async function getAll(): Promise<TradeOffer[]> {
    return await fetchAPI(
        `${baseUrl}/api/tradeOffers`,
        async response => await response.json()
    )
}

export async function getByID(id: string): Promise<TradeOffer | null> {
    return await fetchAPI(
        `${baseUrl}/api/tradeOffers/${id}`,
        async r => await r.json()
    )
}
