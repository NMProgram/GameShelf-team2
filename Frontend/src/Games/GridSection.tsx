import styles from "../CSS/GridSection.module.css"

export default function GridSection(props: {heading: string, content: string}) {
    return (
        <section className={styles.grid}>
            <h2>{props.heading}</h2>
            <p>{props.content}</p>
        </section>
    )
}
