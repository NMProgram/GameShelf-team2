import styles from "../CSS/CardListing.module.css"

export default function CardListing<T>(props: { fallback: string, items: T[], toCard: (value: T) => React.ReactNode, children?: React.ReactNode }) {
    return (
        <ol className={styles.card}>
            {props.children}
            {props.items.length === 0 && <p>{props.fallback}</p>}
            {props.items.map(props.toCard)}
        </ol>
    )
}
