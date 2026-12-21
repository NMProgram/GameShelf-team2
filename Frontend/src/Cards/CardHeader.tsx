import styles from "../CSS/CardHeader.module.css"

export default function CardHeader(props: { title: string, children: React.ReactNode }) {
    return (
        <div className={styles.cardHeader}>
            <h3>{props.title}</h3>
            <span>{props.children}</span>
        </div>
    )
}
