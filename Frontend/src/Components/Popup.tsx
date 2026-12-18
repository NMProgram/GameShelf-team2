import styles from "../CSS/Popup.module.css"
import ErrorMessage from "../FormComponents/ErrorMessage"

export default function Popup(props: {error?: string | null, actionButtons?: React.ReactNode, onClose: () => void, children: React.ReactNode }) {
    return (
        <div className={styles.overlay} onClick={props.onClose}>
            <div className={styles.popup} onClick={e => e.stopPropagation()}>
                <div className={styles.popupActionButtons}>
                    {props.actionButtons}
                    <button className={styles.close} onClick={props.onClose}>X</button>
                </div>
                {props.children}

                <ErrorMessage value={props.error ?? null} />
            </div>
        </div>
    )
}
