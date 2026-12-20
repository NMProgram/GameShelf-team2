import styles from "../CSS/Popup.module.css"
import ErrorMessage from "../FormComponents/ErrorMessage"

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

function Overlay(props: { onClose: () => void, children: React.ReactNode }) {
    return (
        <dialog className={styles.overlay} onClick={props.onClose}>
            {props.children}
        </dialog>
    )
}
