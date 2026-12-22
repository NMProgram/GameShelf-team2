import styles from "../CSS/Popup.module.css"
import Overlay from "./Overlay"
import { PopupHeader } from "./Headers"

export type PopupProps = {
    actionButtons?: React.ReactNode,
    onClose: () => void
}

export default function PopupDialog(props: { popup: PopupProps, children: React.ReactNode }) {
    return (
        <Overlay onClose={props.popup.onClose}>
            <Popup popup={props.popup} children={props.children} />
        </Overlay>
    )
}

function Popup(props: { popup: PopupProps, children: React.ReactNode }) {
    return (
        <div className={styles.popup} onClick={e => e.stopPropagation()}>
            <PopupHeader actionButtons={props.popup.actionButtons} onClose={props.popup.onClose} />
            {props.children}
        </div>
    )
}
