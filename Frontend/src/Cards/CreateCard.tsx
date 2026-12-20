import styles from "../CSS/CreateCard.module.css"

import { CreateCardButton } from "./CardButtons"

export default function CreateCard(props: { text: string, buttonText: string, onClick: () => void }) {
    return (
        <section className={styles.createCard}>
            <h2>{props.text}</h2>
            <CreateCardButton text={props.buttonText} onClick={props.onClick} />
        </section>
    )
}
