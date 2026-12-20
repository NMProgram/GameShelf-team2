import styles from "../CSS/Overlay.module.css"

export default function Overlay(props: { onClose: () => void, children: React.ReactNode }) {
    return (
        <dialog className={styles.overlay} onClick={props.onClose}>
            {props.children}
        </dialog>
    )
}
