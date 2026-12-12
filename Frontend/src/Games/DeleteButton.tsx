import styles from "../CSS/DeleteButton.module.css"

export default function DeleteButton(props: {onClick?: () => void, children: React.ReactNode})
{
    return (
        <button onClick={props.onClick} className={styles.deleteButton}>
            {props.children}
        </button>
    )
}
