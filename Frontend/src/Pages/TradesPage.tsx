import type { TradeOffer } from "../Types/TradeOffer";
import Card from "../Components/Card";
import useLoad from "../Hooks/useLoad";
import * as offerAPI from "../API/trades"
import { useState } from "react";
import styles from "../CSS/Cards.module.css"
import ErrorMessage from "../FormComponents/ErrorMessage";

function TradeCard(props: { offer: TradeOffer, onOpen: () => void }) {
    const formatTime = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
    return (
        <Card 
            title={`${props.offer.offerGame.name} → ${props.offer.receiveGame.name}`} 
            description={"From " + props.offer.sender.name} 
            onOpen={props.onOpen}
        >
            <p className={styles.cardDate}>{formatTime(props.offer.timeOffered)}</p>
        </Card>
    )
}

export default function TradesPage() {
    const [refresh, setRefresh] = useState<number>(0);
    const { value: offers, error, loading } = useLoad(offerAPI.getAll, [refresh])

    if (loading || !offers) {
        return <p>Loading Trades...</p>
    }

    if (error) {
        return <ErrorMessage value={error} />
    }

    const handleRefresh = () => setRefresh(c => c + 1);

    return (
        <div className={styles.cardsMain}>
            <span className={styles.cardsHeading}>
                <h2>Trades</h2>
            </span>
            <div className={styles.cardsContainer}>
                {offers?.map(offer => <TradeCard offer={offer} onOpen={handleRefresh} />)}
            </div>
        </div>
    )
}
