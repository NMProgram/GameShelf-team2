import type { TradeOffer } from "../Types/TradeOffer";

import Card from "../Cards/Card";
import { formatTime } from "../Utilities/dateTimeUtils";

export default function TradeCard(props: { offer: TradeOffer, onOpen: () => void }) {
    const title: string = `${props.offer.offerGame.name} → ${props.offer.receiveGame.name}`;
    const description: string = `From ${props.offer.sender.name}`;

    return (
        <Card onOpen={props.onOpen} title={title} aside={description} footer={formatTime(props.offer.timeOffered)}>
            <p>{props.offer.isClosed ? "Closed" : "Open"}</p>
        </Card>
    )
}
