import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import * as offerAPI from "../API/trades"

import PageHeading from "./PageHeading";
import CardListing from "../Cards/CardListing";

import type { TradeOffer } from "../Types/TradeOffer";
import TradeCard from "../Trades/TradeCard";

import ErrorMessage from "../FormComponents/ErrorMessage";

export default function Trades() {
    const [refresh, setRefresh] = useState<number>(0);
    const { value: offers, error, loading } = useLoad(offerAPI.getAll, [refresh])

    if (loading) {
        return <p>Loading Trades...</p>
    }

    if (error && !offers) {
        return <ErrorMessage value={error} />
    }

    const handleRefresh = () => setRefresh(c => c + 1);

    const toCard = (offer: TradeOffer) => (
        <TradeCard key={offer.sender.id} offer={offer} onOpen={handleRefresh} />
    )

    return (
        <>
            <PageHeading header="Trades" sidebar="" />
            <CardListing fallback="No Trades Found" items={offers ?? []} toCard={toCard} />
        </>
    )
}
