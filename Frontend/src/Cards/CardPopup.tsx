import Popup from "../Components/Popup"
import styles from "../CSS/Popup.module.css"

export default function CardPopup(props: {
    title: string,
    buttons?: React.ReactNode,
    actionButtons?: React.ReactNode,
    error: string | null,
    onClose: () => void,
    children?: React.ReactNode
})

{
    return (
        <Popup error={props.error} actionButtons={props.actionButtons} onClose={props.onClose}>
            <h2>{props.title}</h2>
            {props.children}

            {props.buttons && (
                <div className={styles.popupButtons}>
                    {props.buttons}
                </div>
            )}
        </Popup>
    )
}
