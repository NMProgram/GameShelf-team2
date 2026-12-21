import styles from "../CSS/Popup.module.css"
import ErrorMessage from "../FormComponents/ErrorMessage"
import Overlay from "./Overlay"
import { CloseButton } from "../Components/Buttons"

export type PopupProps = {
    error?: string | null,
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
            <PopupHeader popup={props.popup} />
            {props.children}

            <ErrorMessage value={props.popup.error ?? null} />
        </div>
    )
}

function PopupHeader(props: {popup: PopupProps}) {
    return (
        <div className={styles.popupActionButtons}>
            {props.popup.actionButtons}
            <CloseButton onClick={props.popup.onClose}>X</CloseButton>
        </div>
    )
}
