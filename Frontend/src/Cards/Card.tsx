import styles from "../CSS/Cards.module.css"

export default function Card(props: { 
    title: string, 
    description: string, 
    onOpen: () => void, 
    children?: React.ReactNode 
}) 

{
    return (
        <section className={styles.card} onClick={props.onOpen} role="button" onKeyDown={e => { if (e.key === "Enter") props.onOpen() }}>
            <h3>{props.title}</h3>
            <p className={styles.cardDescription}>{props.description}</p>
            {props.children}
        </section>
    )
}
