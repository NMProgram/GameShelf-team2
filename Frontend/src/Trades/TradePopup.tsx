import useLoad from "../Hooks/useLoad";

import * as tradeAPI from "../API/trades"

import PopupDialog from "../Components/Popup"
import CardPopup from "../Cards/CardPopup"
import type { TradeOffer } from "../Types/TradeOffer";
import { formatTime } from "./TradeCard";

export function TradePopup({ tradeID, reloadState, onClose }: { tradeID: string, reloadState: [number, () => void], onClose: () => void }) {
    const [reloadCount, _] = reloadState;

    const {
        value: trade,
        error,
    } = useLoad<TradeOffer | null>(() => tradeAPI.getByID(tradeID), [tradeID, reloadCount])

    if (error) {
        return (
            <PopupDialog popup={{ onClose }}>
                <p>{error}</p>
            </PopupDialog>
        )
    }

    if (!trade) {
        return (
            <PopupDialog popup={{ onClose }}>
                <p>{"Loading trade..."}</p>
            </PopupDialog>
        )
    }

    return (
        <CardPopup
            title={`${trade.offerGame.name} → ${trade.receiveGame.name}`}
            buttons={null}
            actionButtons={null}
            error={null}
            onClose={onClose}
        >
            <h3>Sender</h3>
            <p>{trade.sender.name}</p>

            <h3>Time Offered</h3>
            <p>{formatTime(trade.timeOffered)}</p>

            <h3>Game Offered</h3>
            <p>{trade.offerGame.name}</p>

            <h3>Game To Receive</h3>
            <p>{trade.receiveGame.name}</p>

            <h3>Status</h3>
            {trade.isClosed ? <p>Closed</p> : <p>Open</p>}
        </CardPopup>
    )
}
