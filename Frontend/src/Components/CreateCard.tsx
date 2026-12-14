import styles from "../CSS/Cards.module.css"

export default function CreateCard(props: { title: string, buttonText: string, onCreate: () => void }) {
    return (
        <div className={styles.createCard}>
            <h2>{props.title}</h2>
            <button className={styles.createCardButton} onClick={props.onCreate}>
                {props.buttonText}
            </button>
        </div>
    )
}