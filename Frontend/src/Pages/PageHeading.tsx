import styles from "../CSS/PageHeading.module.css"

export default function PageHeading(props: { header: string, sidebar: string }) {
    return (
        <div className={styles.pageHeading}>
            <h2>{props.header}</h2>
            <p>{props.sidebar}</p>
        </div>
    )
}
