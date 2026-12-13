import styles from "../CSS/Popup.module.css"

export default function Popup(props: {onClose: () => void, children: React.ReactNode }) {
    return (
        <div className={styles.overlay} onClick={props.onClose}>
            <div className={styles.popup} onClick={e => e.stopPropagation()}>
                <button className={styles.close} onClick={props.onClose}>x</button>
                {props.children}
            </div>
        </div>
    )
}