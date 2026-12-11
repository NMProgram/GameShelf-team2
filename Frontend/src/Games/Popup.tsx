import styles from "../CSS/Popup.module.css"

export default function Popup(props: {show: boolean, children: React.ReactNode}) {
    return (
        <dialog className={styles.popup} open={props.show}>
            <div className={styles.body}>
                {props.children}
            </div>
        </dialog>
    )
}

export function PopupButtons(props: {action: string, onActivate: () => void, onCancel: () => void}) {
    return (
        <span className={styles.popupButtons}>
            <button id={styles.action} onClick={props.onActivate}>{props.action}</button>
            <button id={styles.cancel} onClick={props.onCancel}>Cancel</button>
        </span>
    )
}
