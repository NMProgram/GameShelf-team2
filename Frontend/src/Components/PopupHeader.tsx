import styles from "../CSS/PopupHeader.module.css"
import type { PopupProps } from "./Popup"
import { CloseButton } from "./Buttons"

export default function PopupHeader(props: {popup: PopupProps}) {
    return (
        <header className={styles.popup}>
            {props.popup.actionButtons}
            <CloseButton onClick={props.popup.onClose}>X</CloseButton>
        </header>
    )
}
