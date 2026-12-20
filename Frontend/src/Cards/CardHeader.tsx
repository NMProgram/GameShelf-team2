import styles from "../CSS/CardHeader.module.css"

export default function CardHeader(props: { title: string, description: string }) {
    return (
        <div className={styles.cardHeader}>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    )
}
