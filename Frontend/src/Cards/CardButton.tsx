import styles from "../CSS/CardButton.module.css"

export default function CardButton(props: {text: string, onClick: () => void}) {
    return (
        <button className={styles.cardButton} onClick={e => { e.stopPropagation(); props.onClick() }}>
            {props.text}
        </button>
    )
}
