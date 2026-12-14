import styles from "../CSS/Popup.module.css"
import ErrorMessage from "../FormComponents/ErrorMessage"

export default function Popup(props: {error?: string | null, onClose: () => void, children: React.ReactNode }) {
    return (
        <div className={styles.overlay} onClick={props.onClose}>
            <div className={styles.popup} onClick={e => e.stopPropagation()}>
                <button className={styles.close} onClick={props.onClose}>x</button>
                {props.children}

                <ErrorMessage value={props.error ?? null} />
            </div>
        </div>
    )
}
