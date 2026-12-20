import styles from "../CSS/CardFooter.module.css"

export default function CardFooter(props: {text: string}) {
    return (
        <p className={styles.cardFooter}>
            {props.text}
        </p>
    )
}
