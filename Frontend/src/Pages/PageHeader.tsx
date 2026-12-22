import styles from "../CSS/PageHeader.module.css"

export default function PageHeader(props: { header: string, sidebar: string }) {
    return (
        <header className={styles.page}>
            <h2>{props.header}</h2>
            <p>{props.sidebar}</p>
        </header>
    )
}
