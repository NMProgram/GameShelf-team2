import styles from "../CSS/Popup.module.css"
import ErrorMessage from "../FormComponents/ErrorMessage"
import Overlay from "./Overlay"

type PopupProps = {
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
            <ActionButtons popup={props.popup} />
            {props.children}

            <ErrorMessage value={props.popup.error ?? null} />
        </div>
    )
}

function ActionButtons(props: {popup: PopupProps}) {
    return (
        <div className={styles.popupActionButtons}>
            {props.popup.actionButtons}
            <CloseButton onClose={props.popup.onClose} />
        </div>
    )
}

function CloseButton(props: {onClose: () => void}) {
    return (
        <button className={styles.close} onClick={props.onClose}>
            X
        </button>
    )
}
