import styles from "../CSS/CardHeader.module.css"

export default function CardHeader(props: { title: string, children: React.ReactNode }) {
    return (
        <header className={styles.card}>
            <h3>{props.title}</h3>
            <span>{props.children}</span>
        </header>
    )
}
