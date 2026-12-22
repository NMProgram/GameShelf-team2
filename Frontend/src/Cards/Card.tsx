import styles from "../CSS/Cards.module.css"

export default function Card(props: {
    onOpen: () => void,
    children?: React.ReactNode
}) {
    return (
        <li className={styles.card} onClick={props.onOpen} role="button" onKeyDown={e => e.key === "Enter" && props.onOpen()}>
            {props.children}
        </li>
    )
}
