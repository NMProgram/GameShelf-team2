import Popup from "./Popup"
import styles from "../CSS/Popup.module.css"

export default function CardPopup(props: {
    title: string,
    buttons?: React.ReactNode,
    onClose: () => void,
    children?: React.ReactNode
})

{
    return (
        <Popup onClose={props.onClose}>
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