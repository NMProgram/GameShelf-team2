import styles from "../CSS/CardListing.module.css"

export default function CardListing<T>(props: { fallback: string, items: T[], toCard: (value: T) => React.ReactNode, children?: React.ReactNode }) {
    return (
        <article className={styles.cardListing}>
            {props.children}
            {props.items.length === 0 && <p>{props.fallback}</p>}
            {props.items.map(props.toCard)}
        </article>
    )
}
