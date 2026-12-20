import CardHeader from "./CardHeader"
import styles from "../CSS/Cards.module.css"

export default function Card(props: {
    title: string,
    description: string,
    onOpen: () => void,
    children?: React.ReactNode
}) {
    return (
        <section className={styles.card} onClick={props.onOpen} role="button" onKeyDown={e => { if (e.key === "Enter") props.onOpen() }}>
            <CardHeader title={props.title} description={props.description} />
            {props.children}
        </section>
    )
}
