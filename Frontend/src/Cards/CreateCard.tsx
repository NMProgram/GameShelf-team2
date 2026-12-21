import styles from "../CSS/CreateCard.module.css"

import { CreateCardButton } from "../Components/Buttons"

export default function CreateCard(props: { text: string, buttonText: string, onClick: () => void }) {
    return (
        <section className={styles.createCard}>
            <h2>{props.text}</h2>
            <CreateCardButton onClick={props.onClick}>{props.buttonText}</CreateCardButton>
        </section>
    )
}
