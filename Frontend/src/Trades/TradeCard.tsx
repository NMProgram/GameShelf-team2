import type { TradeOffer } from "../Types/TradeOffer";

import Card from "../Cards/Card";
import CardBody from "../Cards/CardBody";
import { CardFooter } from "../Components/Footers";
import { CardButton } from "../Components/Buttons";
import { CardHeader } from "../Components/Headers"

export default function TradeCard(props: { offer: TradeOffer, onOpen: () => void }) {
    const formatTime = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

    const title: string = `${props.offer.offerGame.name} → ${props.offer.receiveGame.name}`;
    const description: string = `From ${props.offer.sender.name}`;

    return (
        <Card onOpen={props.onOpen}>
            <CardHeader title={title}>{description}</CardHeader>
            <CardBody>
                <p>{props.offer.isClosed ? "Closed" : "Open"}</p>
                <CardButton onClick={() => { }}>View</CardButton>
            </CardBody>
            <CardFooter>
                Offered: {formatTime(props.offer.timeOffered)}
            </CardFooter>
        </Card>
    )
}
